
import React, { useState, useEffect, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { ChatPanel } from './components/ChatPanel';
import { BrowserPanel } from './components/BrowserPanel';
import { initChat, sendMessageToAI } from './services/geminiService';
import type { Message } from './types';
import { Role } from './types';

function App() {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      content: 'مرحباً! أنا مساعدك الذكي لتصفح الويب. كيف يمكنني مساعدتك اليوم؟',
    }
  ]);
  const [browserUrl, setBrowserUrl] = useState<string>('https://www.google.com');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const initializeChat = async () => {
      try {
        const session = await initChat();
        setChatSession(session);
      } catch (error) {
        console.error("Failed to initialize chat session:", error);
        setMessages(prev => [...prev, { role: Role.MODEL, content: 'عذراً, حدث خطأ أثناء تهيئة مساعد الذكاء الاصطناعي.' }]);
      }
    };
    initializeChat();
  }, []);

  const handleSendMessage = useCallback(async (userInput: string) => {
    if (!userInput.trim() || isLoading || !chatSession) return;

    const newUserMessage: Message = { role: Role.USER, content: userInput };
    setMessages(prevMessages => [...prevMessages, newUserMessage]);
    setIsLoading(true);

    try {
      const aiResponse = await sendMessageToAI(chatSession, userInput);
      
      const gotoRegex = /\[GOTO:(https?:\/\/[^\s\]]+)\]/;
      const match = aiResponse.match(gotoRegex);

      let cleanResponse = aiResponse;

      if (match && match[1]) {
        const url = match[1];
        setBrowserUrl(url);
        cleanResponse = aiResponse.replace(gotoRegex, '').trim();
      }

      if (cleanResponse) {
        const newAiMessage: Message = { role: Role.MODEL, content: cleanResponse };
        setMessages(prevMessages => [...prevMessages, newAiMessage]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = { role: Role.MODEL, content: 'عذراً, واجهتني مشكلة في معالجة طلبك. الرجاء المحاولة مرة أخرى.' };
      setMessages(prevMessages => [...prevMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, chatSession]);
  
  const handleUrlChange = (newUrl: string) => {
    // Basic validation for URL
    if (newUrl.startsWith('http://') || newUrl.startsWith('https://')) {
       setBrowserUrl(newUrl);
    } else {
       setBrowserUrl(`https://${newUrl}`);
    }
  }

  return (
    <div className="flex h-screen bg-slate-900 text-slate-100 font-sans">
      <div className="w-1/3 max-w-md flex flex-col border-l border-slate-700">
        <ChatPanel
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
        />
      </div>
      <div className="flex-1 flex flex-col">
        <BrowserPanel 
            url={browserUrl} 
            onUrlSubmit={handleUrlChange}
        />
      </div>
    </div>
  );
}

export default App;
   