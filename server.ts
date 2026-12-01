import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { VANGUARD_SYSTEM_INSTRUCTION } from './src/data/assistantSpecPrompt.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const GEMINI_MODEL = 'gemini-2.5-flash';

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

function getApiKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return undefined;
  }
  return key;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/assistant/status', (_req, res) => {
    const hasKey = Boolean(getApiKey());
    res.json({
      mode: hasKey ? 'LIVE_GEMINI' : 'LOCAL_SPEC_ENGINE',
      model: hasKey ? GEMINI_MODEL : null,
    });
  });

  app.post('/api/assistant/chat', async (req, res) => {
    const apiKey = getApiKey();
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
        fallbackRecommended: true,
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      history?: unknown;
      lang?: unknown;
    };

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message || message.length > 2000) {
      res.status(400).json({ error: 'Invalid message payload.' });
      return;
    }

    const lang = body.lang === 'ru' ? 'ru' : 'en';
    const rawHistory = Array.isArray(body.history) ? body.history : [];
    const safeHistory: ChatHistoryItem[] = rawHistory
      .filter(
        (item): item is ChatHistoryItem =>
          typeof item === 'object' &&
          item !== null &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.content === 'string' &&
          item.content.length <= 4000
      )
      .slice(-8);

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = [
        ...safeHistory.map((item) => ({
          role: item.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: item.content }],
        })),
        {
          role: 'user',
          parts: [
            {
              text: `[UI_LANG=${lang.toUpperCase()}] ${message}`,
            },
          ],
        },
      ];

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
        config: {
          systemInstruction: VANGUARD_SYSTEM_INSTRUCTION,
        },
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({
          error: 'Empty response from Gemini API.',
          fallbackRecommended: true,
        });
        return;
      }

      res.json({
        reply: text,
        engine: 'LIVE_GEMINI',
        model: GEMINI_MODEL,
      });
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : 'Upstream Gemini request failed.';
      res.status(502).json({
        error: errMsg,
        fallbackRecommended: true,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vanguard SRE showcase server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
