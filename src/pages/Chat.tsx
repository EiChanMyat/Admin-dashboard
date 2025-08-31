import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Menu, X, Home, Wifi, WifiOff, GraduationCap, TrendingUp } from 'lucide-react';
import api from '../api';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

type ConnectionStatus = 'online' | 'offline' | 'checking';

interface CareerRoadmapChatProps {
  onNavigate?: (path: string) => void;
}

const CareerRoadmapChat: React.FC<CareerRoadmapChatProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI assistant. How can I help you today?",
      sender: 'ai',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('checking');
  const [activePage, setActivePage] = useState<string>(window.location.pathname);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const showToast = (title: string, description: string, variant: 'default' | 'destructive' = 'default') => {
    console.log(`${variant === 'destructive' ? 'ERROR' : 'INFO'}: ${title} - ${description}`);
    alert(`${title}: ${description}`);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fixed connection status check
  const checkConnectionStatus = async () => {
    setConnectionStatus('checking'); // Set to checking state immediately
    
    try {
      const response = await api.get("/health");
      // The response was successful if we reach here (any 2xx status)
      setConnectionStatus("online");
    } catch (error) {
      // First endpoint failed, try the fallback
      try {
        await api.head("/chat");
        // If this succeeds, we're online
        setConnectionStatus("online");
      } catch (fallbackError) {
        // Both endpoints failed, we're offline
        console.error('Connection check failed:', error, fallbackError);
        setConnectionStatus("offline");
      }
    }
  };

  useEffect(() => {
    checkConnectionStatus();
    const interval = setInterval(checkConnectionStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInputText = inputText;
    setInputText('');
    setIsLoading(true);

    try {
      const response = await api.post("/chat", {
        message: currentInputText,
        timestamp: new Date().toISOString()
      });

      const aiMessage: Message = {
        id: messages.length + 2,
        text: response.data.message || response.data.response || "I received your message but couldn't generate a proper response.",
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
      if (connectionStatus !== "online") {
        setConnectionStatus("online");
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setConnectionStatus("offline");

      const errorMessage: Message = {
        id: messages.length + 2,
        text: "Sorry, I'm having trouble connecting to the server. Please check if the AI service is running and try again.",
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const navigateTo = (path: string) => {
    setActivePage(path);
    if (onNavigate) onNavigate(path);
    else window.location.href = path;
  };

  const getStatusColor = () => {
    switch (connectionStatus) {
      case 'online': return 'text-green-500';
      case 'offline': return 'text-red-500';
      case 'checking': return 'text-yellow-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusText = () => {
    switch (connectionStatus) {
      case 'online': return 'Online';
      case 'offline': return 'Offline';
      case 'checking': return 'Checking...';
      default: return 'Unknown';
    }
  };

  const getStatusIcon = () => {
    switch (connectionStatus) {
      case 'online': return <Wifi className="h-4 w-4" />;
      case 'offline': return <WifiOff className="h-4 w-4" />;
      case 'checking': return <Wifi className="h-4 w-4 animate-pulse" />;
      default: return <WifiOff className="h-4 w-4" />;
    }
  };

  const adjustTextareaHeight = () => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = `${Math.min(inputRef.current.scrollHeight, 120)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [inputText]);

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-card border-r border-border transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
    
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h1 className="text-xl font-semibold">AI Assistant</h1>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md hover:bg-accent transition-colors"
          >
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <div className="p-4 space-y-3">
          <button
            onClick={() => navigateTo('/')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 
              ${activePage === '/' 
                ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' 
                : 'bg-secondary hover:bg-accent text-secondary-foreground'}`}
          >
            <Home className="h-5 w-5" />
            <span>Back to Home</span>
          </button>

          <button
            onClick={() => {
              if (connectionStatus === 'offline') {
                showToast("Service Unavailable", "AI service is offline. Please check the connection.", "destructive");
                return;
              }
              navigateTo('/major');
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 
              ${activePage === '/major' 
                ? 'bg-primary text-primary-foreground font-medium shadow-sm' 
                : 'bg-secondary hover:bg-accent text-secondary-foreground'}`}
          >
            <GraduationCap className="h-5 w-5" />
            <span>Major Recommendation</span>
          </button>

          <button
            onClick={() => {
              if (connectionStatus === 'offline') {
                showToast("Service Unavailable", "AI service is offline. Please check the connection.", "destructive");
                return;
              }
              navigateTo('/ai');
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 
              ${activePage === '/ai' 
                ? 'bg-green-600 text-white shadow-sm' 
                : 'bg-secondary hover:bg-accent text-secondary-foreground'}`}
          >
            <TrendingUp className="h-5 w-5" />
            <span>Career Roadmap</span>
          </button>
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-card text-card-foreground border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md hover:bg-accent transition-colors"
              >
                <Menu className="h-5 w-5 text-muted-foreground" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="font-semibold">Career Roadmap AI Assistant</h2>
                  <div className={`flex items-center gap-2 text-sm ${getStatusColor()}`}>
                    {getStatusIcon()}
                    <span>{getStatusText()}</span>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={checkConnectionStatus}
              className="px-3 py-1.5 text-xs bg-secondary hover:bg-accent 
              text-secondary-foreground rounded-md transition-colors duration-200"
              disabled={connectionStatus === 'checking'}
            >
              {connectionStatus === 'checking' ? 'Checking...' : 'Refresh Status'}
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 bg-background">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-4 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.sender === 'ai' && (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-primary-foreground" />
                  </div>
                )}

                <div className={`max-w-3xl ${message.sender === 'user' ? 'order-1' : ''}`}>
                  <div
                    className={`px-4 py-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-card text-card-foreground shadow-sm border border-border'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
                  </div>
                  <p
                    className={`text-xs text-muted-foreground mt-1 ${
                      message.sender === 'user' ? 'text-right' : ''
                    }`}
                  >
                    {message.timestamp}
                  </p>
                </div>

                {message.sender === 'user' && (
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center order-2">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Loading indicator */}
            {isLoading && (
              <div className="flex gap-4 justify-start">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="max-w-3xl">
                  <div className="px-4 py-3 rounded-2xl bg-card text-card-foreground shadow-sm border border-border">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-card border-t border-border px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    connectionStatus === 'offline'
                      ? 'Server offline - check connection...'
                      : 'Ask about career paths, roadmaps, and guidance...'
                  }
                  className="w-full px-4 py-3 bg-muted border border-input rounded-2xl 
                  resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent 
                  text-foreground placeholder-muted-foreground text-sm min-h-[48px] max-h-[120px]"
                  disabled={connectionStatus === 'offline' || isLoading}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!inputText.trim() || isLoading || connectionStatus === 'offline'}
                className="p-3 bg-primary hover:opacity-90 disabled:bg-muted disabled:text-muted-foreground 
                text-primary-foreground rounded-2xl transition-all duration-200 disabled:cursor-not-allowed 
                transform hover:scale-105 active:scale-95"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center">
              {connectionStatus === 'offline'
                ? 'Server is offline - messages cannot be sent'
                : isLoading 
                ? 'Sending message...'
                : 'Press Enter to send, Shift+Enter for new line'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerRoadmapChat;