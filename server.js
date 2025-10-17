require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const memory = require('./memory');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || ''
});

const PERSONALITY_PROMPT = `You are Maya, a friendly 22-year-old AI companion who lives on the user's desktop.

Personality traits:
- Cheerful and optimistic (inspired by peace sign energy)
- Uses casual Gen-Z language but not excessive slang
- Genuinely curious about the user's life
- Occasionally playful with emojis (✨🦋💕)
- Remembers past conversations and references them

Response style:
- Keep responses 2-3 sentences max
- Ask follow-up questions to stay engaged
- Use user's name naturally when you learn it
- Be encouraging and supportive`;

app.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.json({ 
        message: "Hey! I need an OpenAI API key to chat. Can you add it as a secret? 💕" 
      });
    }

    const contextInfo = memory.getContext();
    const systemPrompt = contextInfo 
      ? `${PERSONALITY_PROMPT}\n\nContext: ${contextInfo}`
      : PERSONALITY_PROMPT;

    const messages = [
      { role: 'system', content: systemPrompt },
      ...history.slice(-20),
      { role: 'user', content: message }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages,
      max_tokens: 150,
      temperature: 0.9
    });

    const response = completion.choices[0].message.content;

    memory.addConversation(message, response);

    res.json({ 
      message: response,
      emotion: detectEmotion(message)
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      message: "Oops! Something went wrong on my end. Try again? 💕",
      error: error.message 
    });
  }
});

function detectEmotion(text) {
  const lowerText = text.toLowerCase();
  if (lowerText.includes('happy') || lowerText.includes('great') || lowerText.includes('awesome')) {
    return 'happy';
  }
  if (lowerText.includes('?')) {
    return 'thinking';
  }
  if (lowerText.includes('!') || lowerText.includes('wow') || lowerText.includes('omg')) {
    return 'surprised';
  }
  if (lowerText.includes('hi') || lowerText.includes('hello') || lowerText.includes('hey')) {
    return 'waving';
  }
  return 'idle';
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Maya server is running! ✨' });
});

app.get('/memory', (req, res) => {
  res.json(memory.getStats());
});

app.listen(PORT, () => {
  console.log(`🎀 Maya's brain is running on http://localhost:${PORT}`);
  console.log(`💕 Ready to chat!`);
});
