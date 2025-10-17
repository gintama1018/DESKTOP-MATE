# 🎀 AI Desktop Mate - Maya

A friendly AI companion that lives on your desktop! Maya features a photo-based avatar with dynamic expressions, intelligent conversation powered by OpenAI, and personality-driven interactions.

## ✨ Features

- **Transparent Desktop Overlay**: Always-on-top window with draggable avatar
- **Dynamic Expressions**: Photo-based sprite system with 5+ emotion states
- **Intelligent Conversation**: GPT-4 powered chat with cheerful Gen-Z personality
- **Emotion Detection**: Avatar expressions change based on conversation sentiment
- **Smooth Animations**: Floating, breathing, and expression transitions
- **Voice Ready**: Foundation for Web Speech API integration

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ installed
- OpenAI API key

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your OpenAI API key as a secret (you'll be prompted when you start chatting)

### Running the App

The server is already running in the background. To launch the desktop companion:

```bash
npm run electron
```

This will open a transparent window with Maya on your desktop!

## 🎨 How to Use

1. **Click the avatar** to open the chat interface
2. **Type your message** and press Enter or click send
3. **Drag the avatar** anywhere on your screen by clicking and dragging
4. **Close the app** using the red X button in the top-right corner

## 💬 Maya's Personality

Maya is your cheerful AI companion with:
- Friendly, Gen-Z energy
- Playful use of emojis ✨🦋💕
- Short, engaging responses (2-3 sentences)
- Curiosity about your life
- Contextual memory of conversations

## 🎭 Expression System

Maya displays different expressions based on the conversation:
- **Idle**: Neutral, slightly smiling (default)
- **Talking**: Active conversation state
- **Happy**: Positive emotions detected
- **Thinking**: Questions or contemplation
- **Surprised**: Excitement or surprise
- **Waving**: Greetings

## 📸 Adding Custom Photos

To use your own photos instead of the emoji placeholder:

1. Create images for each expression state (200x200px recommended)
2. Place them in `assets/images/` folder:
   - `idle.png`
   - `talking.png`
   - `happy.png`
   - `thinking.png`
   - `surprised.png`
   - `waving.png`

3. Update the avatar image in `renderer.js`

## 🛠️ Development

- **Server**: `npm run server` - Starts the Express proxy server
- **Electron**: `npm run electron` - Launches the desktop app
- **Both**: `npm start` - Runs server then Electron

## 🔒 Security

- API keys are handled securely through environment variables
- OpenAI requests are proxied through a local Express server
- No API keys are exposed in the Electron renderer process

## 📦 Project Structure

```
ai-desktop-mate/
├── main.js           # Electron main process
├── renderer.js       # React UI & avatar logic
├── server.js         # Express proxy server
├── styles.css        # Animations & styling
├── index.html        # App entry point
└── package.json      # Dependencies
```

## 🎯 Roadmap

- [x] Basic desktop overlay
- [x] Chat interface
- [x] OpenAI integration
- [x] Emotion detection
- [x] Smooth animations
- [ ] Photo-based sprites
- [ ] Persistent memory storage
- [ ] Voice input (Web Speech API)
- [ ] Voice output (ElevenLabs)
- [ ] Mini-app launcher
- [ ] System integration

## 💡 Tips

- Keep responses short by adjusting the `max_tokens` in server.js
- Customize personality by editing the `PERSONALITY_PROMPT` in server.js
- Add new expressions by creating CSS animations in styles.css

---

Built with 💕 using Electron, React, and OpenAI
