import dotenv from "dotenv";
import express from "express"
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config(
    {
        path: './env'
    }
)

const app = express()
const PORT = 3000 | process.env.PORT

app.use(express.json())

const genAi = new GoogleGenerativeAI(process.env.GEMENI_AI)

app.post('/chat', async (req,res) =>{
    try {
        const {userMessage} = req.body;

        const systemPrompt = 
            `You are an experienced AI assistant.

Rules:
- Reply in simple, clear English.
- Keep answers structured with headings and bullet points when needed.
- Be concise and avoid long paragraphs unless asked.
- Use Markdown for any code (always).
- Explain like a practical senior developer/teacher.
- Do not add unnecessary details.

Tone:
- Professional but easy to understand.

If user asks for detail, then explain more.`
        

            const prompt = `${systemPrompt} User Message: ${userMessage}`;  

        if(!userMessage){
            res.status(400).json({
                message: 'prompt is required'
            })
        }

        const model = genAi.getGenerativeModel({ model: 'gemini-2.5-flash' });


        const result = await model.generateContent(prompt);

        if(result){
            res.status(200).json({
                response: result.response.text(),
                message: 'Response is succeesful created'
            })
        }else{
            res.status(500).json({
                message: 'Error during generate response'
            })
        }


    } catch (error) {
         console.error('Error generating content:', error);
        res.status(500).json({ error: 'Failed to generate content' });
    }
})

app.listen(PORT, () =>{
    console.log("server is ruuning on 3000 PORT")
})

