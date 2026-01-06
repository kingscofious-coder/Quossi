"use client";

import React, { useState } from 'react';
import { Mic, Monitor, Loader2 } from 'lucide-react';

export default function LiveCoPilot() {
  const [isSharing, setIsSharing] = useState(false);
  const [isLoadingShare, setIsLoadingShare] = useState(false);
  const [isLoadingStop, setIsLoadingStop] = useState(false);

  const handleShareScreen = async () => {
    setIsLoadingShare(true);
    console.log('Starting screen share...');
    // Add your screen sharing logic here
    setTimeout(() => {
      setIsLoadingShare(false);
      setIsSharing(true);
    }, 2000); // 2 second delay for demo
  };

  const handleStopSharing = async () => {
    setIsLoadingStop(true);
    console.log('Stopping screen share...');
    // Add your stop sharing logic here
    setTimeout(() => {
      setIsLoadingStop(false);
      setIsSharing(false);
    }, 1500); // 1.5 second delay for demo
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 via-black to-black">
      {/* Header */}
      <div className="bg-black/50 backdrop-blur-sm border-b border-zinc-800 py-4">
        <h1 className="text-white text-xl font-semibold text-center">
          Live Co-Pilot
        </h1>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-72px)] px-4">
        {/* Glowing Orb with Microphone */}
        <div className="relative mb-16">
          {/* Outer glow */}
          <div className="absolute inset-0 rounded-full bg-yellow-500/30 blur-3xl scale-150"></div>
          
          {/* Middle glow */}
          <div className="absolute inset-0 rounded-full bg-yellow-500/20 blur-2xl scale-125"></div>
          
          {/* Orb */}
          <div className="relative w-40 h-40 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center shadow-2xl">
            {/* Inner circle */}
            <div className="absolute inset-4 rounded-full border-2 border-yellow-400/30"></div>
            
            {/* Microphone Icon */}
            <div className="mt-3">
              <Mic 
                className={`w-12 h-12 ${isSharing ? 'text-black' : 'text-zinc-300'}`} 
                strokeWidth={2}
              />
            </div>
          </div>
        </div>

        {/* Text */}
        <p className="text-gray-400 text-lg text-center mb-10 max-w-md">
          {isSharing 
            ? "I'm watching your screen. Talk to me about your trades!"
            : "Share your screen and I'll help you trade in real-time"
          }
        </p>

        {/* Button */}
        {!isSharing ? (
          <button
            onClick={handleShareScreen}
            disabled={isLoadingShare}
            className="bg-yellow-500 hover:bg-yellow-400 disabled:bg-yellow-600 disabled:cursor-not-allowed text-black font-semibold px-8 py-4 rounded-xl transition-colors flex items-center gap-3 shadow-lg shadow-yellow-500/20"
          >
            {isLoadingShare ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Starting...
              </>
            ) : (
              <>
                <Monitor className="w-5 h-5" />
                Share Screen
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleStopSharing}
            disabled={isLoadingStop}
            className="bg-transparent border-2 border-red-500 hover:bg-red-500/10 disabled:border-red-700 disabled:text-red-700 disabled:cursor-not-allowed text-red-500 font-semibold px-8 py-4 rounded-xl transition-colors flex items-center gap-3"
          >
            {isLoadingStop ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Stopping...
              </>
            ) : (
              'Stop Sharing'
            )}
          </button>
        )}
      </div>
    </div>
  );
}