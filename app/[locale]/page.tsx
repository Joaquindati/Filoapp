'use client';

import { useState } from 'react';
import LayoutDoric from '@/components/LayoutDoric';
import PhilosopherCard from '@/components/PhilosopherCard';
import ChatInterface from '@/components/ChatInterface';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  score?: number;
}

export default function Home() {
  const t = useTranslations('HomePage');
  const tPhilosophers = useTranslations('Philosophers');

  const [selectedPhilosopher, setSelectedPhilosopher] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  const philosophers = [
    {
      id: 'socrates',
      name: tPhilosophers('socrates.name'),
      description: tPhilosophers('socrates.description'),
      shape: 'circle' as const,
    },
    {
      id: 'nietzsche',
      name: tPhilosophers('nietzsche.name'),
      description: tPhilosophers('nietzsche.description'),
      shape: 'triangle' as const,
    },
    {
      id: 'kant',
      name: tPhilosophers('kant.name'),
      description: tPhilosophers('kant.description'),
      shape: 'rect' as const,
    },
  ];

  const handleSelectPhilosopher = (id: string) => {
    setSelectedPhilosopher(id);
    setMessages([{
      id: 'init',
      role: 'assistant',
      content: `I am ${philosophers.find(p => p.id === id)?.name}. Approach and speak.`
    }]);
  };

  const handleSendMessage = async (content: string) => {
    if (!selectedPhilosopher) return;

    // Optimistic Update
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map(m => ({ role: m.role, content: m.content })), // Send history
          philosopherId: selectedPhilosopher,
          userId: 'guest-user' // Auth TBD
        })
      });

      const data = await response.json();

      if (data.error) throw new Error(data.error);

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.content
      }]);

      if (data.scoreEarned) {
        setCurrentScore(prev => prev + data.scoreEarned);
      }

    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'My thought process was interrupted by the chaos of the server.'
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const activePhilosopherData = philosophers.find(p => p.id === selectedPhilosopher);

  return (
    <LayoutDoric>
      <AnimatePresence mode="wait">
        {!selectedPhilosopher ? (
          <motion.div
            key="welcome"
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center min-h-[80vh] space-y-12"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-serif font-bold text-mediterranean-blue tracking-tighter">
                {t('title')}
              </h1>
              <p className="text-xl text-gray-600 max-w-lg mx-auto font-light">
                {t('subtitle')} <br />
                <span className="font-medium text-terracotta">{t('subtitleHighlight')}</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
            >
              {philosophers.map((p, index) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 * (index + 1) }}
                  onClick={() => handleSelectPhilosopher(p.id)}
                >
                  <PhilosopherCard
                    id={p.id}
                    name={p.name}
                    description={p.description}
                    shape={p.shape}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="chat"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full h-full"
          >
            <button
              onClick={() => setSelectedPhilosopher(null)}
              className="mb-4 text-sm text-gray-500 hover:text-mediterranean-blue flex items-center gap-1"
            >
              ← {t('back')}
            </button>
            <ChatInterface
              philosopherName={activePhilosopherData?.name || 'Unknown'}
              philosopherId={selectedPhilosopher}
              initialMessages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              score={currentScore}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </LayoutDoric>
  );
}
