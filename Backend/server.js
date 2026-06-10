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
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({
                message: 'prompt is required'
            });
        }

     
        for (const activekeys of apiKeys) {
           
            if (!activekeys) continue; 

            try {
                
                const genAi = new GoogleGenerativeAI(activekeys);
                const model = genAi.getGenerativeModel({ model: 'gemini-2.5-flash' });
                
                const result = await model.generateContent(message);

                if (result && result.response) {
                    // FIXED & SAFE: Jab response mil jaye, return karke loop se bahar nikal jao
                    return res.status(200).json({
                        response: result.response.text()
                    });
                }
            } catch (error) {
                // FIXED: Yahan se response nahi bhejna! 
                // Bas console par error dikhao taake loop agli key par chal paray
                console.warn(`Key failed or exhausted. Trying next key...`, error?.message || error);
            }
        }

        // Agar saari loop chal gayi aur koi bhi key kamyab nahi hui (Worst Case)
        return res.status(429).json({ 
            error: 'All API keys are exhausted or failed. Please try again later.' 
        });

    } catch (error) {
        console.error('Global Server Error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});