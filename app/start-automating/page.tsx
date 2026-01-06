'use client';

import React, { useState, useEffect } from 'react';
import { Plus, LayoutGrid, Bot, Send, Play, Pause, Settings, Trash2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import ParticlesBackground from '../ParticlesBackground';

interface Automation {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'stopped';
  createdAt: Date;
}

export default function AutomationPage() {
  const [showLogo, setShowLogo] = useState(false);
  const [currentView, setCurrentView] = useState<'home' | 'create' | 'manage'>('home');
  const [automations, setAutomations] = useState<Automation[]>([
    {
      id: '1',
      name: 'Momentum Breakout Bot',
      description: 'Trades breakouts above resistance levels with volume confirmation',
      status: 'active',
      createdAt: new Date('2024-01-15')
    },
    {
      id: '2',
      name: 'Support Bounce Strategy',
      description: 'Buys dips at key support levels with RSI oversold signals',
      status: 'paused',
      createdAt: new Date('2024-01-10')
    }
  ]);
  const [chatMessages, setChatMessages] = useState([
    {
      id: '1',
      sender: 'bot',
      text: "Hey! I'm here to help you automate your trading strategy. Tell me about your current trading approach — what signals do you use? What are your entry and exit rules? Don't worry about being technical, just explain it like you would to a friend."
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [automationName, setAutomationName] = useState('');
  const [automationDescription, setAutomationDescription] = useState('');
  const [isLoadingAction, setIsLoadingAction] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage = {
        id: Date.now().toString(),
        sender: 'user',
        text: newMessage
      };
      setChatMessages(prev => [...prev, userMessage]);
      setNewMessage('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: "Thanks for sharing that! Based on what you've described, I can help create an automation. Let me ask a few more questions to make sure I understand your strategy correctly..."
        };
        setChatMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleCreateAutomation = () => {
    if (automationName.trim() && automationDescription.trim()) {
      setIsCreating(true);
      setTimeout(() => {
        const newAutomation: Automation = {
          id: Date.now().toString(),
          name: automationName,
          description: automationDescription,
          status: 'stopped',
          createdAt: new Date()
        };
        setAutomations(prev => [newAutomation, ...prev]);
        setAutomationName('');
        setAutomationDescription('');
        setIsCreating(false);
        setCurrentView('manage');
      }, 2000);
    }
  };

  const handleToggleAutomation = (id: string) => {
    setIsLoadingAction(id);
    setTimeout(() => {
      setAutomations(prev => prev.map(auto =>
        auto.id === id
          ? { ...auto, status: auto.status === 'active' ? 'paused' : 'active' }
          : auto
      ));
      setIsLoadingAction(null);
    }, 1000);
  };

  const handleDeleteAutomation = (id: string) => {
    setAutomations(prev => prev.filter(auto => auto.id !== id));
  };

  if (currentView === 'home') {
    return (
      <div className="min-h-screen bg-black text-white relative flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Ambient Background Glow */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 pointer-events-none">
          <div className="w-[250px] h-[250px] md:w-[500px] md:h-[400px] bg-yellow-500/20 blur-[80px] md:blur-[120px] rounded-full animate-breathe" />
        </div>

        <ParticlesBackground />

        <div className="w-full max-w-4xl relative z-10 animate-fade-in-up">
          {/* Logo Animation */}
          <div className="text-center mb-8">
            <div className="relative h-[130px] mb-0 flex items-center justify-center">
              {/* Text Version */}
              <h1
                className={`absolute transition-all duration-1000 transform ${
                  !showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm translate-y-4'
                } text-yellow-500 text-5xl font-black tracking-tighter drop-shadow-2xl`}
              >
                QUOSSI
              </h1>

              {/* Logo Version */}
              <div
                className={`absolute transition-all duration-1000 transform ${
                  showLogo ? 'opacity-100 scale-100 blur-0 translate-y-0' : 'opacity-0 scale-90 blur-sm -translate-y-4'
                }`}
              >
                <Image
                  src="/image-removebg-preview.png"
                  alt="Quossi Logo"
                  width={150}
                  height={150}
                  className="w-32 h-32 object-contain drop-shadow-2xl"
                />
              </div>
            </div>
            <h1 className="-mt-4 text-3xl font-bold text-white mb-2">
              Start Automating Your Trading
            </h1>
            <p className="text-gray-400 text-sm">
              Turn your trading strategies into rule-based automation bots. No coding required.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {/* Create New Automation Card */}
            <div
              onClick={() => setCurrentView('create')}
              className="bg-zinc-900/50 border-2 border-yellow-600 rounded-2xl p-8 hover:bg-zinc-900/70 transition-colors cursor-pointer group flex items-start gap-6"
            >
              <div className="bg-yellow-500 w-16 h-16 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 transition-colors">
                <Plus className="w-7 h-7 text-black" strokeWidth={3} />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-3">Create New Automation</h2>
                <p className="text-gray-400 leading-relaxed">
                  Describe your trading strategy in plain language and we'll help you build it into a fully automated bot.
                </p>
              </div>
            </div>

            {/* Manage Automations Card */}
            <div
              onClick={() => setCurrentView('manage')}
              className="bg-zinc-900/50 border-2 border-zinc-800 rounded-2xl p-8 hover:bg-zinc-900/70 hover:border-zinc-700 transition-colors cursor-pointer group flex items-start gap-6"
            >
              <div className="bg-zinc-800 w-16 h-16 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-zinc-700 transition-colors">
                <LayoutGrid className="w-7 h-7 text-gray-400" strokeWidth={2} />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-3">Manage Automations</h2>
                <p className="text-gray-400 leading-relaxed">
                  View, control, and monitor all your automation bots from a simple dashboard.
                </p>
              </div>
            </div>
          </div>

          {/* Footer Text */}
          <div className="text-center">
            <p className="text-gray-500 text-sm">
              All automations run 24/7 with real-time monitoring and instant notifications.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'create') {
    return (
      <div className="min-h-screen bg-black text-white px-4 py-16 overflow-hidden">
        <ParticlesBackground />
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={() => setCurrentView('home')}
              className="text-gray-400 hover:text-white transition-colors mb-4"
            >
              ← Back to Home
            </button>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Let's <span className="text-yellow-500">automate</span> your trading
            </h1>
            <p className="text-gray-400 text-lg">
              Describe your strategy. I'll help turn it into an automation bot.
            </p>
          </div>

          {/* Chat Messages */}
          <div className="space-y-4 mb-8 max-h-96 overflow-y-auto">
            {chatMessages.map((message) => (
              <div key={message.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  {message.sender === 'bot' ? (
                    <Bot className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <div className="w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-black font-bold">U</span>
                    </div>
                  )}
                  <span className={`text-sm font-semibold ${message.sender === 'bot' ? 'text-yellow-500' : 'text-yellow-500'}`}>
                    {message.sender === 'bot' ? 'Automation Assistant' : 'You'}
                  </span>
                </div>
                <p className="text-gray-200 leading-relaxed">
                  {message.text}
                </p>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
              placeholder="Describe your trading strategy..."
              className="w-full bg-zinc-900 text-white placeholder-gray-500 p-6 pr-24 rounded-2xl border border-zinc-800 focus:border-zinc-700 focus:outline-none focus:ring-0 transition-colors resize-none min-h-[120px]"
              rows={4}
            />
            <button
              onClick={handleSendMessage}
              className="absolute bottom-6 right-6 bg-yellow-600 hover:bg-yellow-500 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>

          {/* Quick Create Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => setCurrentView('manage')}
              className="bg-zinc-800 hover:bg-zinc-700 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Skip to Manual Creation
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'manage') {
    return (
      <div className="min-h-screen bg-black text-white px-4 py-16 overflow-hidden">
        <ParticlesBackground />
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <button
              onClick={() => setCurrentView('home')}
              className="text-gray-400 hover:text-white transition-colors mb-4"
            >
              ← Back to Home
            </button>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Manage Your <span className="text-yellow-500">Automations</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Control and monitor all your trading automation bots.
            </p>
          </div>

          {/* Create New Automation Form */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold mb-4">Create New Automation</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                placeholder="Automation Name"
                value={automationName}
                onChange={(e) => setAutomationName(e.target.value)}
                className="bg-zinc-800 text-white placeholder-gray-500 p-3 rounded-lg border border-zinc-700 focus:border-zinc-600 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Brief Description"
                value={automationDescription}
                onChange={(e) => setAutomationDescription(e.target.value)}
                className="bg-zinc-800 text-white placeholder-gray-500 p-3 rounded-lg border border-zinc-700 focus:border-zinc-600 focus:outline-none"
              />
            </div>
            <button
              onClick={handleCreateAutomation}
              disabled={!automationName.trim() || !automationDescription.trim() || isCreating}
              className="w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-zinc-700 disabled:text-gray-500 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              {isCreating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Create Automation
                </>
              )}
            </button>
          </div>

          {/* Automations List */}
          <div className="space-y-4">
            {automations.length === 0 ? (
              <div className="text-center py-12">
                <LayoutGrid className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No Automations Yet</h3>
                <p className="text-gray-400">Create your first automation to get started.</p>
              </div>
            ) : (
              automations.map((automation) => (
                <div key={automation.id} className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{automation.name}</h3>
                      <p className="text-gray-400">{automation.description}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        Created {automation.createdAt.toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        automation.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        automation.status === 'paused' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-gray-500/20 text-gray-400'
                      }`}>
                        {automation.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleAutomation(automation.id)}
                      disabled={isLoadingAction === automation.id}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-500 disabled:bg-yellow-700 disabled:text-gray-300 text-black py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      {isLoadingAction === automation.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : automation.status === 'active' ? (
                        <>
                          <Pause className="w-4 h-4" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          Start
                        </>
                      )}
                    </button>
                    <button className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors">
                      <Settings className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteAutomation(automation.id)}
                      className="p-2 bg-red-600 hover:bg-red-500 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  return null;
}
