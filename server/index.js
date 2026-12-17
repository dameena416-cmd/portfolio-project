import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, aiEnabled: Boolean(process.env.GEMINI_API_KEY) }));

app.post('/api/generate', async (req, res) => {
  const { name, role, skills, experience } = req.body || {};
  if (!name || !role) return res.status(400).json({ error: 'Please provide your name and role.' });

  if (!process.env.GEMINI_API_KEY) {
    return res.json({
      mode: 'demo',
      text: `${name} is an aspiring ${role} who enjoys building practical, user-focused applications. With experience in ${skills || 'modern web technologies'}, ${name} is focused on learning by building, solving problems, and creating useful digital products. ${experience || 'Always curious and ready to take on new challenges.'}`
    });
  }

  try {
    const prompt = `Write a polished first-person portfolio introduction in 70-100 words. Name: ${name}. Role: ${role}. Skills: ${skills || 'not specified'}. Experience: ${experience || 'not specified'}. Be authentic, concise, and do not invent achievements.`;
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + process.env.GEMINI_API_KEY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'AI request failed');
    const text = data.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('').trim();
    if (!text) throw new Error('The AI returned an empty response.');
    res.json({ mode: 'ai', text });
  } catch (error) {
    res.status(502).json({ error: error.message || 'Could not generate content.' });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`PortfolioAI API running at http://localhost:${port}`));