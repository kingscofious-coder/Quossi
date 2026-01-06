import React, { useState } from 'react';

// Define the available markets and their instruments
const MARKET_DATA = {
  FX: [
    'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'USD/CAD', 'AUD/USD', 'NZD/USD',
    'EUR/GBP', 'EUR/JPY', 'EUR/CHF', 'EUR/AUD', 'EUR/NZD', 'EUR/CAD',
    'GBP/JPY', 'GBP/CHF', 'GBP/AUD', 'GBP/NZD', 'GBP/CAD',
    'AUD/JPY', 'AUD/CHF', 'AUD/CAD', 'AUD/NZD',
    'NZD/JPY', 'NZD/CHF', 'NZD/CAD',
    'CAD/JPY', 'CAD/CHF'
  ],
  Metals: ['XAU/USD (Gold)', 'XAG/USD (Silver)', 'Platinum', 'Palladium'],
  Crypto: ['BTC/USD', 'ETH/USD', 'SOL/USD', 'XRP/USD', 'BNB/USD', 'ADA/USD', 'DOGE/USD']
};

type MarketType = keyof typeof MARKET_DATA;

interface MarketInstrumentSelectorProps {
  onContinue: (market: string, instruments: string[]) => void;
}

export const MarketInstrumentSelector: React.FC<MarketInstrumentSelectorProps> = ({ onContinue }) => {
  const [selectedMarket, setSelectedMarket] = useState<MarketType | null>(null);
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>([]);

  const handleMarketClick = (market: MarketType) => {
    if (selectedMarket !== market) {
      setSelectedMarket(market);
      setSelectedInstruments([]); // Reset instruments when switching markets
    }
  };

  const handleInstrumentClick = (instrument: string) => {
    if (selectedInstruments.includes(instrument)) {
      // Deselect
      setSelectedInstruments(prev => prev.filter(i => i !== instrument));
    } else {
      // Select (max 3)
      if (selectedInstruments.length < 3) {
        setSelectedInstruments(prev => [...prev, instrument]);
      }
    }
  };

  const handleContinue = () => {
    if (selectedMarket && selectedInstruments.length > 0) {
      onContinue(selectedMarket, selectedInstruments);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto p-4">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-gray-900">Market Selection</h1>
        <p className="text-gray-600">Select the market where you want to apply this strategy.</p>
      </div>

      {/* Step 0: Market Selection */}
      {!selectedMarket && (
        <div className="space-y-4 animate-in fade-in duration-300">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(Object.keys(MARKET_DATA) as MarketType[]).map((market) => (
            <div
              key={market}
              onClick={() => handleMarketClick(market)}
              className={`
                cursor-pointer rounded-xl p-6 border-2 transition-all duration-200 flex flex-col items-center justify-center h-32
                ${selectedMarket === market 
                  ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md' 
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm text-gray-600'}
              `}
            >
              <span className="text-xl font-bold">{market}</span>
            </div>
          ))}
        </div>
        </div>
      )}

      {/* Step 1: Instrument Selection */}
      {selectedMarket && (
        <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Select Instruments</h2>
            <span className={`text-sm font-medium ${selectedInstruments.length === 3 ? 'text-red-500' : 'text-gray-500'}`}>
              {selectedInstruments.length} / 3 Selected
            </span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {MARKET_DATA[selectedMarket].map((instrument) => {
              const isSelected = selectedInstruments.includes(instrument);
              const isDisabled = !isSelected && selectedInstruments.length >= 3;

              return (
                <button
                  key={instrument}
                  onClick={() => handleInstrumentClick(instrument)}
                  disabled={isDisabled}
                  className={`
                    px-4 py-3 rounded-lg text-sm font-medium border transition-all
                    ${isSelected 
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm' 
                      : isDisabled
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50'}
                  `}
                >
                  {instrument}
                </button>
              );
            })}
          </div>

          <div className="pt-6 flex justify-between items-center">
            <button
              onClick={() => setSelectedMarket(null)}
              className="px-6 py-3 rounded-lg font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleContinue}
              disabled={selectedInstruments.length === 0}
              className={`
                px-8 py-3 rounded-lg font-bold text-white transition-all
                ${selectedInstruments.length > 0 
                  ? 'bg-green-600 hover:bg-green-700 shadow-lg transform hover:-translate-y-0.5' 
                  : 'bg-gray-300 cursor-not-allowed'}
              `}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketInstrumentSelector;