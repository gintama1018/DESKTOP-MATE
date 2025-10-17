# AI Desktop Mate - Maya

## Project Overview
An Electron-based AI desktop companion featuring a photo-based avatar with dynamic expressions, intelligent conversation powered by OpenAI GPT-4, and personality-driven interactions. Maya lives as a transparent overlay on your desktop, providing cheerful companionship with Gen-Z energy.

## Current State
- **MVP Complete**: Core functionality implemented
- **Server Status**: Express proxy server running on port 3001
- **Features Active**: 
  - Transparent desktop overlay with draggable avatar
  - Chat interface with emotion-responsive expressions
  - OpenAI GPT-4 integration with personality
  - Persistent memory system with local JSON storage
  - Smooth animations (float, breathe, expression transitions)

## Recent Changes
*Last updated: October 17, 2025*

### Initial Build
- Set up Electron + React project structure
- Created transparent, always-on-top window with draggable functionality
- Implemented photo-based avatar system with expression states (idle, talking, happy, thinking, surprised, waving)
- Built chat UI with slide-in bubble design
- Integrated OpenAI GPT-4 with cheerful Gen-Z personality prompt
- Added emotion detection system that maps sentiment to avatar expressions
- Implemented smooth CSS animations (floating, breathing, pulse, tilt, wave, sparkle)
- Created persistent memory system with JSON storage
- Set up Express proxy server for secure API communication

## Project Architecture

### Technology Stack
- **Frontend**: Electron + React (via CDN)
- **Backend**: Express.js proxy server
- **AI**: OpenAI GPT-4 API
- **Storage**: Local JSON files
- **Styling**: CSS3 with animations

### Key Components

#### Electron Main Process (`main.js`)
- Creates transparent, frameless window
- Handles IPC communication for window movement and app quit
- Configured for always-on-top overlay

#### React Renderer (`renderer.js`)
- Avatar component with expression states
- Chat interface with slide-in animation
- Drag-and-drop functionality
- Message history management
- Emotion detection for avatar reactions

#### Express Server (`server.js`)
- Proxies OpenAI API requests (secure API key handling)
- Personality prompt implementation
- Emotion detection system
- Memory integration for context-aware responses

#### Memory System (`memory.js`)
- Persistent conversation storage
- User preference learning
- Topic tracking
- Name extraction
- Context generation for GPT-4

### File Structure
```
ai-desktop-mate/
├── main.js              # Electron main process
├── renderer.js          # React UI & avatar logic
├── server.js            # Express proxy server
├── memory.js            # Persistent memory system
├── styles.css           # Animations & styling
├── index.html           # App entry point
├── package.json         # Dependencies
├── README.md            # User documentation
└── user-memory.json     # Persistent user data (gitignored)
```

## How to Run

### Server (Backend)
The server runs automatically via workflow. It can also be started manually:
```bash
npm run server
```

### Electron App (Desktop UI)
Launch the desktop companion:
```bash
npm run electron
```

### Both Together
```bash
npm start
```

## User Preferences

### Avatar Behavior
- **Expression System**: Avatar changes expressions based on conversation emotion
- **Animations**: Floating (3s), breathing (2s), various state-based animations
- **Draggable**: Click and drag avatar anywhere on screen

### Conversation Style
- **Personality**: Cheerful, Gen-Z energy, playful with emojis
- **Response Length**: 2-3 sentences max
- **Engagement**: Asks follow-up questions, remembers context
- **Memory**: Learns user name, preferences, topics

### Technical Preferences
- **API**: OpenAI GPT-4 (temperature: 0.9, max_tokens: 150)
- **Memory**: Stores last 100 conversations, top 10 topics
- **Port**: Server runs on 3001

## Development Notes

### Dependencies
- electron ^28.0.0
- react ^18.2.0
- react-dom ^18.2.0
- express ^4.18.2
- openai ^4.20.0
- cors, dotenv

### Security
- API keys handled via environment variables
- OpenAI requests proxied through Express server
- No API keys exposed in Electron renderer
- User data stored locally, never sent to external servers

### Future Enhancements Planned
1. Real photo-based sprite implementation (replace emoji placeholder)
2. Voice input via Web Speech API
3. Voice output via ElevenLabs
4. Mini-app launcher (notes, timer, weather, calendar)
5. Smart notifications system
6. Desktop integration (app launching, system control)
7. Settings panel for customization
8. Package as installable Windows/Mac app

## Troubleshooting

### Server Not Running
- Check workflow status in Replit
- Verify port 3001 is available
- Check logs for errors

### Avatar Not Responding
- Ensure server is running
- Verify OPENAI_API_KEY secret is set
- Check browser console for errors

### Memory Not Persisting
- Check file permissions for user-memory.json
- Verify memory.js is properly imported in server.js

## API Endpoints

### POST /chat
Sends message to Maya and receives response
```json
{
  "message": "Hello Maya!",
  "history": []
}
```

### GET /health
Server health check

### GET /memory
Retrieve memory stats and user info

## Notes for Future Sessions
- Server runs automatically via workflow
- To test Electron UI, run: `npm run electron`
- Memory is persistent across sessions
- API key required for chat functionality (add via secrets)
- Avatar uses emoji placeholder - real photos can be added to assets/images/
