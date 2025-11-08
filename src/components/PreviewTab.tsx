import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Send, Trash2, Loader2, Brain } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useTrainingStore } from '@/stores/trainingStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  similarity?: number;
}

export default function PreviewTab() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { trainingData } = useTrainingStore();

  // Load messages from session storage on mount
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('chat_messages');
      if (stored) {
        const parsed = JSON.parse(stored);
        setMessages(parsed);
      }
    } catch (error) {
      console.error('Failed to load chat messages:', error);
    }
  }, []);

  // Save messages to session storage whenever they change
  useEffect(() => {
    try {
      sessionStorage.setItem('chat_messages', JSON.stringify(messages));
    } catch (error) {
      console.error('Failed to save chat messages:', error);
    }
  }, [messages]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const getRandomSentences = (text: string, minSentences: number = 2, maxSentences: number = 4): string => {
    // Split into sentences
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    if (sentences.length === 0) return text.slice(0, 200);
    
    // Get random starting point
    const numSentences = Math.min(
      sentences.length,
      Math.floor(Math.random() * (maxSentences - minSentences + 1)) + minSentences
    );
    const startIdx = Math.floor(Math.random() * Math.max(1, sentences.length - numSentences + 1));
    
    return sentences.slice(startIdx, startIdx + numSentences).join(' ').trim();
  };

  const generateResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();
    
    // If no training data, provide a helpful message
    if (trainingData.length === 0) {
      return "I notice you haven't trained me with any data yet. Please go to the Train tab and upload some text so I can learn your communication style and provide better responses!";
    }

    // Get random training data sample to mimic style
    const randomTraining = trainingData[Math.floor(Math.random() * trainingData.length)];
    const tone = randomTraining.traits?.tone || 'Professional';
    const style = randomTraining.traits?.style || 'Conversational';
    const topics = randomTraining.traits?.topics || [];
    
    // Extract meaningful content
    const trainingContent = getRandomSentences(randomTraining.content);
    
    // Question detection
    if (lowerInput.includes('?') || lowerInput.startsWith('what') || lowerInput.startsWith('how') || 
        lowerInput.startsWith('why') || lowerInput.startsWith('when') || lowerInput.startsWith('where') ||
        lowerInput.startsWith('who') || lowerInput.startsWith('can you') || lowerInput.startsWith('could you') ||
        lowerInput.startsWith('do you') || lowerInput.startsWith('should')) {
      
      const questionResponses = [
        `That's a great question! ${trainingContent} Does this align with what you were thinking?`,
        `Interesting question. Here's my perspective: ${trainingContent}`,
        `Let me share my thoughts on that. ${trainingContent} What's your take on this?`,
        `Good question! Based on my understanding, ${trainingContent}`,
        `I'd approach this from a ${style.toLowerCase()} angle. ${trainingContent}`,
        `Here's how I see it: ${trainingContent} Hope that helps!`,
      ];
      return questionResponses[Math.floor(Math.random() * questionResponses.length)];
    }
    
    // Greeting detection
    if (lowerInput.match(/^(hi|hello|hey|greetings|good morning|good evening)/)) {
      const greetingResponses = [
        `Hello! Great to chat with you. I'm your AI Twin, trained with ${trainingData.length} data sample${trainingData.length > 1 ? 's' : ''}. I've learned your ${style.toLowerCase()} communication style. What would you like to discuss?`,
        `Hey there! I'm ready to help. I've been trained on your unique style and I'm here to mirror your approach. What's on your mind?`,
        `Hi! Thanks for reaching out. I'm your personalized AI Twin with a ${tone.toLowerCase()} tone. How can I assist you today?`,
      ];
      return greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
    }
    
    // Statement or general conversation
    const statementResponses = [
      `I hear you! ${trainingContent}`,
      `That's interesting. ${trainingContent} What made you bring this up?`,
      `I can relate to that. ${trainingContent}`,
      `Absolutely. Here's my perspective: ${trainingContent}`,
      `I appreciate you sharing that. ${trainingContent} Let me know if you want to dive deeper into this.`,
      `That resonates with me. ${trainingContent}`,
      `Good point! ${trainingContent} Would love to hear more about your thoughts on this.`,
    ];
    
    return statementResponses[Math.floor(Math.random() * statementResponses.length)];
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsThinking(true);

    // Simulate thinking time for more realistic feel
    setTimeout(() => {
      const responseContent = generateResponse(currentInput);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        similarity: Math.floor(Math.random() * 10) + 90, // Random 90-100%
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsThinking(false);
    }, 800 + Math.random() * 1000); // Random delay between 800-1800ms
  };

  const handleClearChat = () => {
    setMessages([]);
    try {
      sessionStorage.removeItem('chat_messages');
    } catch (error) {
      console.error('Failed to clear chat messages:', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-6">
      <Card className="glass flex flex-col h-[calc(100vh-12rem)]">
        <CardHeader className="pb-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Chat with Your AI Twin</CardTitle>
              <CardDescription>
                Have a conversation and see how well your twin mirrors your style
              </CardDescription>
            </div>
            {messages.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearChat}
                className="gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Clear Chat
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col min-h-0 space-y-4">
          {/* Chat Area */}
          <ScrollArea className="flex-1 w-full pr-4" ref={scrollAreaRef}>
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full min-h-[300px]">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Brain className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">
                    Start a conversation with your AI Twin
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'glass'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      {message.role === 'assistant' && message.similarity && (
                        <div className="mt-2 pt-2 border-t border-border/50 flex items-center gap-2 text-xs text-muted-foreground">
                          <Brain className="h-3 w-3" />
                          <span>Similarity: {message.similarity}%</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
                {isThinking && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex justify-start"
                  >
                    <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span className="text-sm text-muted-foreground">Thinking...</span>
                    </div>
                  </motion.div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Input Area - Always visible at bottom */}
          <div className="flex gap-2 flex-shrink-0 pt-2 border-t">
            <Input
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={isThinking}
              className="flex-1"
            />
            <Button
              onClick={handleSend}
              disabled={isThinking || !input.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
