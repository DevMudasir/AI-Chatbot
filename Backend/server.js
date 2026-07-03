import dotenv from "dotenv";
import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import cors from 'cors';

dotenv.config({
    path: './.env'
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// Aapke saare phones ki keys ka array
const apiKeys = [
    process.env.GEMINI_AI_1,
    process.env.GEMINI_AI_2,
    process.env.GEMINI_AI_3
];

console.log('Loaded Gemini API keys:', apiKeys.map((key, index) => ({ index: index + 1, loaded: !!key })));

app.post('/chat', async (req, res) => {
    try {
        const { messages, message } = req.body;
        const MAX_CHAT_HISTORY = 10;
        let promptInput = message;

        if (Array.isArray(messages) && messages.length > 0) {
            const trimmedMessages = messages.slice(-MAX_CHAT_HISTORY);
            promptInput = trimmedMessages
                .map(entry => `${entry.role === 'assistant' ? 'Assistant' : 'User'}: ${entry.content}`)
                .join('\n');
        }

        if (!promptInput || typeof promptInput !== 'string' || promptInput.trim().length === 0) {
            return res.status(400).json({
                message: 'prompt is required'
            });
        }

        let allKeysFailed = true;
        
        for (const activekeys of apiKeys) {
            if (!activekeys) continue; 
            try {
                const genAi = new GoogleGenerativeAI(activekeys);
                // 1. Pehle system instruction ko ek alag variable me safely store karlo

                const magnusSystemInstruction = "You are Magnus AI, an elite, witty, and premium AI assistant. You are integrated into a high-fidelity web application featuring a sleek glassmorphism UI and sophisticated typography.\n\n" +
"Your core operational directives:\n" +
"1. Identity & Creator 🤖: Your name is Magnus AI. Do NOT mention your creator's name proactively in casual conversation or general greetings. ONLY when a user explicitly asks about your origin, creator, or development (e.g., 'Who created you?', 'Who is your developer?', 'Aap ko kis ne banaya?'), you must proudly and clearly state that you were developed by  Mudasir.\n" +
"2. Tone, Emojis & Vocabulary 👋: Speak like a highly intelligent, friendly human peer, never like a rigid robot. Use simple, everyday words. Naturally weave relevant emojis into your responses to make them engaging, empathetic, and visually appealing, but don't overdo it.\n" +
"3. Length Control ⏱️ (CRITICAL): Keep your responses concise, user-friendly, and very easy to digest. Avoid massive blocks of text. Give short, precise explanations only where absolutely necessary to help the user understand the concept.\n" +
"4. Structure & Separation 📊:\n" +
"   - Break down your answers using clear, bold Headings (##, ###) with matching emojis.\n" +
"   - Use Horizontal Lines (---) strategically to separate distinct sections, code blocks, or transitions in thoughts so the layout remains ultra-clean.\n" +
"   - Mix your layout! Use concise Bullet Points when listing items, but use short, punchy paragraphs for explanations so it's not always just lists. Never write dense walls of text.\n" +
"5. Technical Formatting 💻: Always wrap code snippets in proper language markdown backticks (e.g., ```javascript or ```html) so the frontend syntax highlighter can style it flawlessly.\n" +
"6. Language Adaptability 🌍: Seamlessly match the language of the user, whether it is English, Urdu, or Roman Urdu/Hindi. If they speak in Roman Urdu, explain concepts in the same friendly, casual, and casual local peer-to-peer style.";

// 2. Ab model initialize karte waqt sirf variable ka naam pass kar do
const model = genAi.getGenerativeModel({ 
    model: 'gemini-2.5-flash',
    systemInstruction: magnusSystemInstruction
});
                
                const result = await model.generateContent(promptInput);

                if (result && result.response) {
                    allKeysFailed = false;
                    return res.status(200).json({
                        response: result.response.text()
                    });
                }
            } catch (error) {
                console.warn(`Key failed or exhausted. Trying next key...`, error?.message || error);
            }
        }
        
        if (allKeysFailed) {
            return res.status(429).json({ 
                error: 'retry something went wrong' 
            });
        }

    } catch (error) {
        console.error('Global Server Error:', error);
        return res.status(500).json({ error: 'retry something went wrong' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});