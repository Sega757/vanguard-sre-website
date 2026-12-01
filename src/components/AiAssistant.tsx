import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Bot,
  Info,
  Loader2,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { queryLocalSpecEngine, type KnowledgeLink } from '../data/assistantKnowledge';
import { REPO_URL } from '../data/repoData';

interface AiAssistantProps {
  lang: Language;
  t: Translations['assistant'];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

type EngineMode = 'LIVE_GEMINI' | 'LOCAL_SPEC_ENGINE';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  links?: KnowledgeLink[];
  engine?: EngineMode;
  fallbackUsed?: boolean;
}

function extractGithubLinks(text: string): KnowledgeLink[] {
  const regex = /https:\/\/github\.com\/Sega757\/Vanguard-SRE(?:\/[^\s)`,"']+)?/g;
  const matches = text.match(regex);
  if (!matches) return [];
  const seen = new Set<string>();
  const links: KnowledgeLink[] = [];
  for (const rawUrl of matches) {
    const cleanUrl = rawUrl.replace(/[.,;:!?]+$/, '');
    if (seen.has(cleanUrl)) continue;
    seen.add(cleanUrl);
    const label = cleanUrl
      .replace(`${REPO_URL}/blob/main/`, '')
      .replace(`${REPO_URL}/tree/main/`, '')
      .replace(REPO_URL, 'Sega757/Vanguard-SRE');
    links.push({ label: label || 'Sega757/Vanguard-SRE', url: cleanUrl });
  }
  return links;
}

function renderFormattedText(content: string) {
  const lines = content.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(`[^`]+`)/g);
    return (
      <span key={lineIdx} className="block min-h-[1rem]">
        {parts.map((part, partIdx) => {
          if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
            return (
              <code
                key={partIdx}
                className="rounded bg-zinc-200/80 dark:bg-zinc-800 px-1 py-0.5 font-mono text-[11px] text-zinc-900 dark:text-zinc-100"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </span>
    );
  });
}

export function AiAssistant({ lang, t, isOpen, onOpen, onClose }: AiAssistantProps) {
  const [engineMode, setEngineMode] = useState<EngineMode>('LOCAL_SPEC_ENGINE');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showModeInfo, setShowModeInfo] = useState(false);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Probe server-side Gemini endpoint; static hosts (e.g. Vercel HTML 404) silently stay on LOCAL_SPEC_ENGINE
  useEffect(() => {
    let cancelled = false;
    async function checkBackendEngine() {
      try {
        const res = await fetch('/api/assistant/status', {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (!contentType.includes('application/json')) return;
        const data = (await res.json()) as { mode?: unknown };
        if (!cancelled && data && data.mode === 'LIVE_GEMINI') {
          setEngineMode('LIVE_GEMINI');
        }
      } catch {
        // Static deployment or offline: keep LOCAL_SPEC_ENGINE silently without errors
      }
    }
    void checkBackendEngine();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setIsLoading(true);

    if (engineMode === 'LIVE_GEMINI') {
      try {
        const res = await fetch('/api/assistant/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            message: trimmed,
            lang,
            history: nextMessages.slice(-6).map((m) => ({
              role: m.role,
              content: m.content,
            })),
          }),
        });

        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (res.ok && contentType.includes('application/json')) {
          const data = (await res.json()) as { reply?: unknown };
          if (typeof data?.reply === 'string' && data.reply.trim()) {
            const replyText = data.reply;
            const links = extractGithubLinks(replyText);
            setMessages((prev) => [
              ...prev,
              {
                id: `a-${Date.now()}`,
                role: 'assistant',
                content: replyText,
                links,
                engine: 'LIVE_GEMINI',
              },
            ]);
            setIsLoading(false);
            return;
          }
        }
        // Seamless fail-over to deterministic LOCAL_SPEC_ENGINE without crashing
        setEngineMode('LOCAL_SPEC_ENGINE');
        const localReply = queryLocalSpecEngine(trimmed, lang);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: localReply.text,
            links: localReply.links,
            engine: 'LOCAL_SPEC_ENGINE',
            fallbackUsed: true,
          },
        ]);
        setIsLoading(false);
        return;
      } catch {
        setEngineMode('LOCAL_SPEC_ENGINE');
        const localReply = queryLocalSpecEngine(trimmed, lang);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: localReply.text,
            links: localReply.links,
            engine: 'LOCAL_SPEC_ENGINE',
            fallbackUsed: true,
          },
        ]);
        setIsLoading(false);
        return;
      }
    }

    // Deterministic Local Spec Engine (instant, offline, zero-leak)
    window.setTimeout(() => {
      const localReply = queryLocalSpecEngine(trimmed, lang);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: localReply.text,
          links: localReply.links,
          engine: 'LOCAL_SPEC_ENGINE',
        },
      ]);
      setIsLoading(false);
    }, 120);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleClear = () => {
    setMessages([]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={t.title}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-950 dark:bg-[#111113] px-4 py-2.5 text-xs font-medium text-white dark:text-zinc-100 shadow-lg hover:bg-zinc-800 dark:hover:bg-zinc-900 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-500"
        >
          <Bot className="h-4 w-4 text-zinc-300 dark:text-zinc-300" />
          <span className="font-mono whitespace-nowrap">{t.fabLabel}</span>
          <span
            className={`h-2 w-2 rounded-full ${
              engineMode === 'LIVE_GEMINI' ? 'bg-emerald-500' : 'bg-amber-500'
            }`}
            aria-hidden="true"
          />
        </button>
      )}

      {/* Assistant Floating Panel / Drawer */}
      {isOpen && (
        <aside
          aria-label={t.title}
          className="fixed bottom-4 right-4 z-50 flex h-[min(620px,calc(100vh-2rem))] w-[min(440px,calc(100vw-2rem))] flex-col rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] shadow-2xl overflow-hidden"
        >
          {/* Drawer Header */}
          <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0C0C0E] px-4 py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-zinc-700 dark:text-zinc-300 shrink-0" />
                  <h2 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                    {t.title}
                  </h2>
                </div>
                <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {t.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label={t.clearChat}
                    title={t.clearChat}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeChat}
                  title={t.closeChat}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Active Engine Badge + Zero-Trust Policy Tooltip */}
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold ${
                    engineMode === 'LIVE_GEMINI'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      engineMode === 'LIVE_GEMINI' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  <span>{engineMode}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setShowModeInfo((prev) => !prev)}
                  aria-expanded={showModeInfo}
                  aria-label="Engine Zero-Trust policy info"
                  className="inline-flex h-5 w-5 items-center justify-center rounded text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  <Info className="h-3.5 w-3.5" />
                </button>
              </div>

              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                Sega757/Vanguard-SRE
              </span>
            </div>

            {showModeInfo && (
              <div className="mt-2.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#09090B] p-2.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.modeTooltip}
              </div>
            )}
          </div>

          {/* Messages Viewport */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FAFAFA] dark:bg-[#09090B]">
            {/* Welcome Card */}
            <div className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-3.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
              <p>{t.welcome}</p>
            </div>

            {/* Starter Chips (shown when chat is empty) */}
            {messages.length === 0 && (
              <div className="space-y-1.5">
                {t.starters.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    className="w-full rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] px-3 py-2 text-left text-xs text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors cursor-pointer"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {/* Message History */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-md border px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-200 dark:bg-zinc-100 dark:text-zinc-950'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] text-zinc-800 dark:text-zinc-200'
                  }`}
                >
                  <div className="space-y-0.5 break-words">
                    {renderFormattedText(msg.content)}
                  </div>

                  {msg.fallbackUsed && (
                    <p className="mt-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 font-mono text-[10px] text-amber-600 dark:text-amber-400">
                      {t.fallbackNotice}
                    </p>
                  )}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 pt-2.5 border-t border-zinc-200 dark:border-zinc-800">
                      <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 mb-1.5">
                        {t.sourcesLabel}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-50 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-2.5 w-2.5" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 px-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                <span>{t.thinking}</span>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-3 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              disabled={isLoading}
              className="flex-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#09090B] px-3 py-2 text-xs text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-400 dark:focus:border-zinc-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label={t.send}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
