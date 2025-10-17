const { useState, useEffect, useRef } = React;

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [expression, setExpression] = useState('idle');
  const [showChat, setShowChat] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ startX: 0, startY: 0 });

  const handleMouseDown = (e) => {
    if (e.target.closest('.chat-container') || e.target.closest('.close-btn')) return;
    setIsDragging(true);
    dragRef.current = { startX: e.clientX, startY: e.clientY };
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - dragRef.current.startX;
        const dy = e.clientY - dragRef.current.startY;
        dragRef.current = { startX: e.clientX, startY: e.clientY };
        
        window.electron.moveWindow({ dx, dy });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    const currentInput = input;
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setExpression('thinking');

    try {
      const response = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: currentInput,
          history: [...messages, userMessage].slice(-20)
        })
      });

      const data = await response.json();
      const assistantMessage = { role: 'assistant', content: data.message };
      
      setExpression('talking');
      
      setTimeout(() => {
        setMessages(prev => [...prev, assistantMessage]);
        setIsTyping(false);
        
        const emotion = data.emotion || 'idle';
        setExpression(emotion);
        
        setTimeout(() => setExpression('idle'), 3000);
      }, 500);
      
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Oops! Something went wrong. Make sure the server is running! 💕' 
      }]);
      setExpression('idle');
      setIsTyping(false);
    }
  };

  const detectEmotion = (text) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('happy') || lowerText.includes('great') || lowerText.includes('awesome') || lowerText.includes('😊') || lowerText.includes('❤️')) {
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
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="app-container">
      <div className="avatar-container" onMouseDown={handleMouseDown}>
        <div className={`avatar ${expression} ${isDragging ? 'dragging' : ''}`} 
             onClick={() => setShowChat(!showChat)}>
          <div className="avatar-image">
            <span className="avatar-placeholder">🎀</span>
          </div>
          <div className="glow-effect"></div>
        </div>
      </div>

      {showChat && (
        <div className="chat-container">
          <div className="chat-header">
            <h3>Maya ✨</h3>
            <button className="close-btn" onClick={() => setShowChat(false)}>×</button>
          </div>
          
          <div className="messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {isTyping && (
              <div className="message assistant typing">
                <span>.</span><span>.</span><span>.</span>
              </div>
            )}
          </div>

          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Talk to Maya..."
              className="chat-input"
            />
            <button onClick={sendMessage} className="send-btn">
              ➤
            </button>
          </div>
        </div>
      )}

      <button 
        className="quit-btn" 
        onClick={() => window.electron.quitApp()}
        title="Close App"
      >
        ×
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
