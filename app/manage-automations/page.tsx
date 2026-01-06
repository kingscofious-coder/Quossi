import React from 'react';
import { Bot, Plus, Pause, Play, Trash2, Settings } from 'lucide-react';

export default function AutomationBotsDashboard() {
  const bots = [
    {
      id: 1,
      name: 'RSI Momentum Bot',
      status: 'Active',
      description: 'Buys when RSI drops below 30, sells when above 70',
      created: '2024-01-18',
      trades: 47
    },
    {
      id: 2,
      name: 'Moving Average Crossover',
      status: 'Paused',
      description: 'Trades based on 50/200 MA crossover signals',
      created: '2024-01-10',
      trades: 23
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-3">
              Your <span className="text-yellow-500">Automation Bots</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Monitor and control all your trading automations
            </p>
          </div>
          <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-6 py-3 rounded-xl transition-colors flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Create New Bot
          </button>
        </div>

        {/* Bot Cards */}
        <div className="space-y-4">
          {bots.map((bot) => (
            <div
              key={bot.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                {/* Left Section */}
                <div className="flex items-start gap-4">
                  <div className="bg-yellow-600/20 p-3 rounded-lg">
                    <Bot className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold">{bot.name}</h3>
                      <span
                        className={`text-xs font-semibold px-3 py-1 rounded-full ${
                          bot.status === 'Active'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-yellow-600/20 text-yellow-500'
                        }`}
                      >
                        {bot.status}
                      </span>
                    </div>
                    <p className="text-gray-400 mb-3">{bot.description}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Created: {bot.created}</span>
                      <span>•</span>
                      <span>{bot.trades} trades executed</span>
                    </div>
                  </div>
                </div>

                {/* Right Section - Actions */}
                <div className="flex items-center gap-3">
                  {bot.status === 'Active' ? (
                    <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors">
                      <Pause className="w-4 h-4" />
                      Pause
                    </button>
                  ) : (
                    <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors">
                      <Play className="w-4 h-4" />
                      Resume
                    </button>
                  )}
                  <button className="p-2 text-gray-400 hover:bg-gray-500/10 rounded-lg transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}