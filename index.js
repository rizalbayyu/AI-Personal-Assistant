import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import Anthropic from '@anthropic-ai/sdk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || 'empty-key'
});

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post('/api/chat', async (req, res) => {
    const { conversation, model, provider } = req.body;
    try {
        if (!Array.isArray(conversation)) throw new Error('Messages must be an array');

        const systemInstruction = `Anda adalah Jarvis Lite, asisten AI yang cerdas, efisien, dan siap membantu pengguna dengan cepat. Jawablah setiap pertanyaan dengan ringkas dan jelas.`;
        let resultText = '';

        if (provider === 'claude') {
            const messages = conversation.map(({ role, text }) => ({
                role: role === 'model' ? 'assistant' : 'user',
                content: text
            }));

            const response = await anthropic.messages.create({
                model: model || 'claude-haiku-4-5-20251001',
                max_tokens: 1024,
                system: systemInstruction,
                messages: messages,
            });
            resultText = response.content[0].text;
        } else {
            const contents = conversation.map(({ role, text }) => ({
                role,
                parts: [{ text }]
            }));
            const response = await ai.models.generateContent({
                model: model || 'gemini-2.5-flash-lite',
                contents,
                config: {
                    temperature: 0.9,
                    topP: 0.5,
                    topK: 20,
                    systemInstruction: systemInstruction
                }
            });
            resultText = response.text;
        }

        res.status(200).json({ result: resultText })
    }
    catch (e) {
        res.status(500).json({ error: e.message })
    }
});