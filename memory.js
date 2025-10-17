const fs = require('fs');
const path = require('path');

const MEMORY_FILE = path.join(__dirname, 'user-memory.json');

class MemorySystem {
  constructor() {
    this.memory = this.loadMemory();
  }

  loadMemory() {
    try {
      if (fs.existsSync(MEMORY_FILE)) {
        const data = fs.readFileSync(MEMORY_FILE, 'utf8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading memory:', error);
    }
    
    return {
      userName: 'friend',
      preferences: {},
      recentTopics: [],
      mood: 'neutral',
      conversations: [],
      firstMeeting: new Date().toISOString(),
      totalMessages: 0
    };
  }

  saveMemory() {
    try {
      fs.writeFileSync(MEMORY_FILE, JSON.stringify(this.memory, null, 2));
    } catch (error) {
      console.error('Error saving memory:', error);
    }
  }

  addConversation(userMessage, assistantResponse) {
    this.memory.totalMessages += 1;
    
    this.memory.conversations.push({
      timestamp: new Date().toISOString(),
      user: userMessage,
      assistant: assistantResponse
    });

    if (this.memory.conversations.length > 100) {
      this.memory.conversations = this.memory.conversations.slice(-100);
    }

    this.extractInfo(userMessage);
    this.saveMemory();
  }

  extractInfo(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('my name is') || lowerMessage.includes("i'm ")) {
      const nameMatch = message.match(/my name is (\w+)|i'?m (\w+)/i);
      if (nameMatch) {
        this.memory.userName = nameMatch[1] || nameMatch[2];
      }
    }

    const topics = this.extractTopics(message);
    if (topics.length > 0) {
      this.memory.recentTopics = [...new Set([...topics, ...this.memory.recentTopics])].slice(0, 10);
    }

    if (lowerMessage.includes('i like') || lowerMessage.includes('i love')) {
      const preferenceMatch = message.match(/i (?:like|love) (.+)/i);
      if (preferenceMatch) {
        if (!this.memory.preferences.likes) {
          this.memory.preferences.likes = [];
        }
        this.memory.preferences.likes.push(preferenceMatch[1]);
      }
    }
  }

  extractTopics(message) {
    const topics = [];
    const keywords = ['work', 'school', 'family', 'friends', 'hobby', 'music', 'movie', 'book', 'game', 'travel', 'food', 'pet'];
    
    keywords.forEach(keyword => {
      if (message.toLowerCase().includes(keyword)) {
        topics.push(keyword);
      }
    });
    
    return topics;
  }

  getContext() {
    const context = [];
    
    if (this.memory.userName && this.memory.userName !== 'friend') {
      context.push(`User's name is ${this.memory.userName}.`);
    }
    
    if (this.memory.preferences.likes && this.memory.preferences.likes.length > 0) {
      context.push(`User likes: ${this.memory.preferences.likes.join(', ')}.`);
    }
    
    if (this.memory.recentTopics.length > 0) {
      context.push(`Recent topics: ${this.memory.recentTopics.join(', ')}.`);
    }
    
    if (this.memory.conversations.length > 0) {
      const lastConvo = this.memory.conversations.slice(-3);
      context.push(`Recent conversation context available.`);
    }
    
    return context.join(' ');
  }

  getUserName() {
    return this.memory.userName;
  }

  getStats() {
    return {
      userName: this.memory.userName,
      totalMessages: this.memory.totalMessages,
      firstMeeting: this.memory.firstMeeting,
      recentTopics: this.memory.recentTopics.slice(0, 5)
    };
  }
}

module.exports = new MemorySystem();
