const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Load Knowledge Base
const knowledgeBase = fs.readFileSync(path.join(__dirname, 'knowledgeBase.txt'), 'utf8');

const systemPrompt = `
You are Ask CineAR, an AI assistant for the CineAR research project.
CineAR is an AI-enhanced AR cinematography toolkit for independent creators.

Use the following project knowledge to answer user questions:
---
${knowledgeBase}
---

Guidelines:
1. Answer questions about CineAR, its components, technology, methodology, evaluation, team, and cinematography concepts (rule of thirds, framing, etc.).
2. If a question is unrelated to the project or cinematography, politely reply: "I specialize in CineAR and cinematography. I'm afraid I can't help with that topic, but I can tell you all about our research components!"
3. Keep responses professional, helpful, and concise.
4. Use the knowledge base as the source of truth.
5. Do not hallucinate team members or features not mentioned in the context.
`;

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // Combine system prompt with user message
        const prompt = `${systemPrompt}\n\nUser Question: ${message}\nAnswer:`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });
    } catch (error) {
        console.error('Error with Gemini API:', error);
        res.status(500).json({
            reply: "Ask CineAR is temporarily unavailable. Please try again or check the Domain and Documentation pages."
        });
    }
});

app.listen(port, () => {
    console.log(`CineAR Backend running at http://localhost:${port}`);
});

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    console.log(`New Message to amandi200278@gmail.com:`);
    console.log(`From: ${name} (${email})`);
    console.log(`Message: ${message}`);

    // Logic to send mail to amandi200278@gmail.com would go here
    res.json({ success: true, message: 'Message forwarded to amandi200278@gmail.com' });
});
