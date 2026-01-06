"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { ExpandableCardDemo } from '../../components/charts';
import ParticlesBackground from '../ParticlesBackground';

export default function ChartsPage() {
  const router = useRouter();
  const [showLogo, setShowLogo] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowLogo((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleViewResults = async () => {
    if (!selectedAsset) return;
    setIsLoading(true);
    // Add your logic here
    setTimeout(() => {
      setIsLoading(false);
      router.push(`/backtesting?asset=${selectedAsset}`);
    }, 1000); // 1 second delay for demo
  };

  return (
    <div className="h-screen bg-black text-white relative overflow-hidden">
      <ParticlesBackground />
      <div className="relative z-10 h-full flex flex-col">




        {/* Charts Content */}
        <div className="flex-1 px-2 md:px-4">
          <ExpandableCardDemo />
        </div>

        {/* Action Button */}
        <div className="flex-shrink-0 p-4 flex justify-end">
          <button
            onClick={handleViewResults}
            disabled={isLoading}
            className="bg-yellow-600 hover:bg-yellow-500 disabled:bg-yellow-700 disabled:text-gray-300 text-white px-6 py-3 rounded-xl font-semibold transition-colors tracking-wide flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading...
              </>
            ) : (
              'Next'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
