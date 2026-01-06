"use client";

import React, { useState } from 'react';
import { X, Minus, Plus, ChevronLeft, Play, Check } from 'lucide-react';

interface TradeResults {
  winRate: number;
  totalTrades: number;
  avgProfit: number;
  avgLoss: number;
  profitFactor: number;
  expectancy: number;
  maxDrawdown: number;
  totalPL: number;
}

interface Instrument {
  id: number;
  name: string;
  code: string;
  sampleSize: number;
  riskReward: number;
  stopLossMin: number;
  stopLossMax: number;
  results: TradeResults | null;
  selected: boolean;
}

type Market = 'FX' | 'Metals' | 'Crypto';

const fxInstruments = [
  { id: 1, name: 'EUR/USD', code: 'EURUSD' },
  { id: 2, name: 'GBP/USD', code: 'GBPUSD' },
  { id: 3, name: 'USD/JPY', code: 'USDJPY' },
  { id: 4, name: 'USD/CHF', code: 'USDCHF' },
  { id: 5, name: 'USD/CAD', code: 'USDCAD' },
  { id: 6, name: 'AUD/USD', code: 'AUDUSD' },
  { id: 7, name: 'NZD/USD', code: 'NZDUSD' },
  { id: 8, name: 'EUR/GBP', code: 'EURGBP' },
  { id: 9, name: 'EUR/JPY', code: 'EURJPY' },
  { id: 10, name: 'EUR/CHF', code: 'EURCHF' },
  { id: 11, name: 'EUR/AUD', code: 'EURAUD' },
  { id: 12, name: 'EUR/NZD', code: 'EURNZD' },
  { id: 13, name: 'EUR/CAD', code: 'EURCAD' },
  { id: 14, name: 'GBP/JPY', code: 'GBPJPY' },
  { id: 15, name: 'GBP/CHF', code: 'GBPCHF' },
  { id: 16, name: 'GBP/AUD', code: 'GBPAUD' },
  { id: 17, name: 'GBP/NZD', code: 'GBPNZD' },
  { id: 18, name: 'GBP/CAD', code: 'GBPCAD' },
  { id: 19, name: 'AUD/JPY', code: 'AUDJPY' },
  { id: 20, name: 'AUD/CHF', code: 'AUDCHF' },
  { id: 21, name: 'AUD/CAD', code: 'AUDCAD' },
  { id: 22, name: 'AUD/NZD', code: 'AUDNZD' },
  { id: 23, name: 'NZD/JPY', code: 'NZDJPY' },
  { id: 24, name: 'NZD/CHF', code: 'NZDCHF' },
  { id: 25, name: 'NZD/CAD', code: 'NZDCAD' },
  { id: 26, name: 'CAD/JPY', code: 'CADJPY' },
  { id: 27, name: 'CAD/CHF', code: 'CADCHF' },
];

const metalsInstruments = [
  { id: 1, name: 'Gold', code: 'XAUUSD' },
  { id: 2, name: 'Silver', code: 'XAGUSD' },
];

const cryptoInstruments = [
  { id: 1, name: 'Bitcoin', code: 'BTCUSDT' },
  { id: 2, name: 'Ethereum', code: 'ETHUSDT' },
  { id: 3, name: 'Solana', code: 'SOLUSDT' },
  { id: 4, name: 'Binance Coin', code: 'BNBUSDT' },
  { id: 5, name: 'XRP', code: 'XRPUSDT' },
  { id: 6, name: 'Cardano', code: 'ADAUSDT' },
  { id: 7, name: 'Avalanche', code: 'AVAXUSDT' },
  { id: 8, name: 'Dogecoin', code: 'DOGEUSDT' },
  { id: 9, name: 'Polygon', code: 'MATICUSDT' },
  { id: 10, name: 'Polkadot', code: 'DOTUSDT' },
  { id: 11, name: 'Litecoin', code: 'LTCUSDT' },
  { id: 12, name: 'Chainlink', code: 'LINKUSDT' },
  { id: 13, name: 'Optimism', code: 'OPUSDT' },
  { id: 14, name: 'Arbitrum', code: 'ARBUSDT' },
  { id: 15, name: 'Cosmos', code: 'ATOMUSDT' },
  { id: 16, name: 'Near', code: 'NEARUSDT' },
  { id: 17, name: 'Filecoin', code: 'FILUSDT' },
  { id: 18, name: 'Aptos', code: 'APTUSDT' },
  { id: 19, name: 'Sui', code: 'SUIUSDT' },
];

const marketInstruments: Record<Market, Omit<Instrument, 'sampleSize' | 'riskReward' | 'stopLossMin' | 'stopLossMax' | 'results' | 'selected'>[]> = {
  FX: fxInstruments,
  Metals: metalsInstruments,
  Crypto: cryptoInstruments,
};

const marketImages = {
  FX: "/photo_2026-01-04_16-06-57.jpg",
  Metals: "/photo_2026-01-04_16-06-35.jpg",
  Crypto: "/photo_2026-01-04_16-06-48.jpg",
};

const TradingStrategyAnalyzer = () => {
  const [step, setStep] = useState(0);
  const [selectedMarket, setSelectedMarket] = useState<Market | null>(null);
  const [selectedInstruments, setSelectedInstruments] = useState<Instrument[]>([]);
  const [expandedMarket, setExpandedMarket] = useState<Market | null>(null);
  const [selectedInstrumentsInMarket, setSelectedInstrumentsInMarket] = useState<Instrument[]>([]);

  const updateInstrument = (id: number, field: keyof Instrument, value: any) => {
    setSelectedInstruments(selectedInstruments.map(instrument =>
      instrument.id === id ? { ...instrument, [field]: value } : instrument
    ));
  };

  const toggleInstrumentSelection = (id: number) => {
    const instrument = selectedInstruments.find(i => i.id === id);
    if (!instrument) return;

    if (!instrument.selected) {
      const selectedCount = selectedInstruments.filter(i => i.selected).length;
      if (selectedCount >= 3) return;
    }
    updateInstrument(id, 'selected', !instrument.selected);
  };

  const toggleInstrumentInMarket = (market: Market, instrument: Omit<Instrument, 'sampleSize' | 'riskReward' | 'stopLossMin' | 'stopLossMax' | 'results' | 'selected'>) => {
    setSelectedInstrumentsInMarket(prev => {
      const isSelected = prev.some(i => i.id === instrument.id);
      if (isSelected) {
        return prev.filter(i => i.id !== instrument.id);
      } else if (prev.length < 3) {
        return [...prev, {
          ...instrument,
          sampleSize: 100,
          riskReward: 2,
          stopLossMin: 10,
          stopLossMax: 50,
          results: null,
          selected: true
        }];
      }
      return prev;
    });
  };

  const proceedWithSelectedInstruments = () => {
    if (selectedInstrumentsInMarket.length > 0) {
      setSelectedInstruments(selectedInstrumentsInMarket);
      setStep(1);
      setExpandedMarket(null);
      setSelectedInstrumentsInMarket([]);
    }
  };

  const generateResults = () => {
    const updatedInstruments = selectedInstruments.map(instrument => {
      const winRate = Math.random() * 40 + 40;
      const totalTrades = instrument.sampleSize;
      const wins = Math.round(totalTrades * (winRate / 100));
      const losses = totalTrades - wins;
      const avgProfit = 2.00;
      const avgLoss = -1.00;
      const profitFactor = (wins * avgProfit) / (losses * Math.abs(avgLoss));
      const expectancy = (winRate / 100 * avgProfit) + ((100 - winRate) / 100 * avgLoss);
      const maxDrawdown = Math.random() * 20 + 10;
      const totalPL = (wins * avgProfit) + (losses * avgLoss);

      return {
        ...instrument,
        results: {
          winRate,
          totalTrades,
          avgProfit,
          avgLoss,
          profitFactor,
          expectancy,
          maxDrawdown,
          totalPL
        }
      };
    });

    setSelectedInstruments(updatedInstruments);
    setStep(4);
  };

  const calculateCombinedStats = () => {
    const selected = selectedInstruments.filter(i => i.selected);
    const totalTrades = selected.reduce((sum, i) => sum + (i.results?.totalTrades || 0), 0);
    const totalPL = selected.reduce((sum, i) => sum + (i.results?.totalPL || 0), 0);
    const avgWinRate = selected.reduce((sum, i) => sum + (i.results?.winRate || 0), 0) / (selected.length || 1);
    const avgExpectancy = selected.reduce((sum, i) => sum + (i.results?.expectancy || 0), 0) / (selected.length || 1);

    return { totalTrades, totalPL, avgWinRate, avgExpectancy };
  };

  const RiskRewardButton = ({ value, selected, onClick }: { value: number; selected: boolean; onClick: () => void }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded ${
        selected
          ? 'bg-yellow-400 text-black font-semibold'
          : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
      }`}
    >
      {value === 5 ? '5+' : value}
    </button>
  );

  if (step === 0) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Select Market</h1>
          <div className="grid grid-cols-3 gap-8">
            {(Object.keys(marketInstruments) as Market[]).map(market => (
              <div key={market} className="space-y-4">
                <button
                  onClick={() => setExpandedMarket(expandedMarket === market ? null : market)}
                  className="w-full bg-neutral-800 hover:bg-neutral-700 text-white py-8 rounded-lg font-semibold flex flex-col items-center gap-4"
                >
                  <img src={marketImages[market]} alt={market} className="w-16 h-16 rounded-full object-cover" />
                  {market}
                </button>
                {expandedMarket === market && (
                  <div className="bg-neutral-900 rounded-lg p-4">
                    <h3 className="text-xl font-bold mb-4">{market} Instruments</h3>
                    <div className="grid grid-cols-4 gap-2 mb-4">
                      {marketInstruments[market].map(instrument => {
                        const isSelected = selectedInstrumentsInMarket.some(i => i.id === instrument.id);
                        return (
                          <button
                            key={instrument.id}
                            onClick={() => toggleInstrumentInMarket(market, instrument)}
                            disabled={!isSelected && selectedInstrumentsInMarket.length >= 3}
                            className={`py-2 px-4 rounded text-sm font-medium transition-colors ${
                              isSelected
                                ? 'bg-yellow-400 text-black font-semibold'
                                : selectedInstrumentsInMarket.length >= 3
                                ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                                : 'bg-neutral-800 hover:bg-neutral-700 text-white'
                            }`}
                          >
                            {instrument.code}
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400 text-sm">
                        Selected: {selectedInstrumentsInMarket.length}/3
                      </span>
                      <button
                        onClick={proceedWithSelectedInstruments}
                        disabled={selectedInstrumentsInMarket.length === 0}
                        className="bg-yellow-400 text-black font-semibold py-2 px-6 rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Proceed with Selected
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto space-y-4">
          {selectedInstruments.map(pair => (
            <div key={pair.id} className="border border-yellow-600 rounded-lg p-6 bg-neutral-900">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => toggleInstrumentSelection(pair.id)}
                    className={`w-6 h-6 rounded border flex items-center justify-center transition-colors ${
                      pair.selected
                        ? 'bg-yellow-400 border-yellow-400 text-black'
                        : 'bg-transparent border-neutral-600 hover:border-neutral-400'
                    }`}
                  >
                    {pair.selected && <Check size={16} strokeWidth={3} />}
                  </button>
                  <div>
                  <h2 className="text-2xl font-bold">{pair.name}</h2>
                  <p className="text-neutral-400 text-sm">{pair.code}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleInstrumentSelection(pair.id)}
                  className="text-neutral-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8">
                <div>
                  <label className="text-neutral-400 text-sm mb-2 block">TRADE SAMPLE SIZE</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateInstrument(pair.id, 'sampleSize', Math.max(1, pair.sampleSize - 1))}
                      className="bg-neutral-800 p-2 rounded hover:bg-neutral-700"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="text-xl font-semibold px-4">{pair.sampleSize} <span className="text-neutral-400 font-normal">trades</span></span>
                    <button
                      onClick={() => updateInstrument(pair.id, 'sampleSize', pair.sampleSize + 1)}
                      className="bg-neutral-800 p-2 rounded hover:bg-neutral-700"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-neutral-400 text-sm mb-2 block">RISK : REWARD</label>
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400 font-semibold mr-2">1</span>
                    <span className="text-neutral-500">:</span>
                    {[2, 3, 4, 5].map(value => (
                      <RiskRewardButton
                        key={value}
                        value={value}
                        selected={pair.riskReward === value}
                        onClick={() => updateInstrument(pair.id, 'riskReward', value)}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-neutral-400 text-sm mb-2 block">STOP LOSS RANGE</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={pair.stopLossMin}
                      onChange={(e) => updateInstrument(pair.id, 'stopLossMin', parseInt(e.target.value) || 0)}
                      className="bg-neutral-800 border border-neutral-700 rounded px-3 py-2 w-20 text-center"
                    />
                    <span className="text-neutral-500">to</span>
                    <input
                      type="number"
                      value={pair.stopLossMax}
                      onChange={(e) => updateInstrument(pair.id, 'stopLossMax', parseInt(e.target.value) || 0)}
                      className="bg-neutral-800 border border-neutral-700 rounded px-3 py-2 w-20 text-center"
                    />
                    <span className="text-neutral-400">pips</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={() => setStep(2)}
            disabled={selectedInstruments.filter(p => p.selected).length === 0}
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Review Configuration
            <span className="text-lg">✓</span>
          </button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {selectedInstruments.filter(p => p.selected).map(pair => (
            <div key={pair.id} className="border border-neutral-800 rounded-lg p-6 bg-neutral-900">
              <h2 className="text-xl font-bold mb-4">{pair.name}</h2>
              <div className="grid grid-cols-3 gap-6 text-sm">
                <div>
                  <span className="text-neutral-400">Sample:</span>
                  <span className="text-yellow-400 font-semibold ml-2">{pair.sampleSize}</span>
                </div>
                <div>
                  <span className="text-neutral-400">R:R:</span>
                  <span className="text-yellow-400 font-semibold ml-2">1:{pair.riskReward}</span>
                </div>
                <div>
                  <span className="text-neutral-400">SL:</span>
                  <span className="text-yellow-400 font-semibold ml-2">{pair.stopLossMin}–{pair.stopLossMax}</span>
                </div>
              </div>
            </div>
          ))}

          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 bg-neutral-800 text-white px-6 py-3 rounded-lg hover:bg-neutral-700"
            >
              <ChevronLeft size={20} />
              Back to Edit
            </button>
            <button
              onClick={() => setStep(3)}
              className="flex-1 bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-500 flex items-center justify-center gap-2"
            >
              Confirm & Lock
              <span className="text-lg">✓</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto space-y-4">
          {selectedInstruments.filter(p => p.selected).map(pair => (
            <div key={pair.id} className="border border-neutral-800 rounded-lg p-6 bg-neutral-900">
              <div className="mb-4">
                <h2 className="text-xl font-bold">{pair.name}</h2>
                <p className="text-neutral-500 text-sm">{pair.code}</p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="text-neutral-400 text-xs mb-1">SAMPLE SIZE</p>
                  <p className="font-mono text-lg">{pair.sampleSize} trades</p>
                </div>
                <div>
                  <p className="text-neutral-400 text-xs mb-1">RISK : REWARD</p>
                  <p className="font-mono text-lg">1 : {pair.riskReward}</p>
                </div>
                <div>
                  <p className="text-neutral-400 text-xs mb-1">STOP LOSS RANGE</p>
                  <p className="font-mono text-lg">{pair.stopLossMin} - {pair.stopLossMax} pips</p>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={generateResults}
            className="w-full bg-yellow-400 text-black font-semibold py-4 rounded-lg hover:bg-yellow-500 flex items-center justify-center gap-2"
          >
            <Play size={20} fill="currentColor" />
            Start Analysis
          </button>
        </div>
      </div>
    );
  }

  if (step === 4) {
    const combined = calculateCombinedStats();

    return (
      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-3 gap-4 mb-8">
            {selectedInstruments.filter(p => p.selected).map(pair => pair.results && (
              <div key={pair.id} className="border border-neutral-800 rounded-lg p-6 bg-neutral-900">
                <h2 className="text-xl font-bold mb-6">{pair.name}</h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">%</span> WIN RATE
                    </p>
                    <p className={`text-2xl font-bold ${pair.results.winRate >= 50 ? 'text-green-400' : 'text-red-400'}`}>
                      {pair.results.winRate.toFixed(1)}%
                    </p>
                  </div>

                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">📊</span> TOTAL TRADES
                    </p>
                    <p className="text-2xl font-bold">{pair.results.totalTrades}</p>
                  </div>

                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">📈</span> AVG PROFIT
                    </p>
                    <p className="text-2xl font-bold text-green-400">
                      {pair.results.avgProfit > 0 ? '+' : ''}{pair.results.avgProfit.toFixed(2)} R
                    </p>
                  </div>

                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">📉</span> AVG LOSS
                    </p>
                    <p className="text-2xl font-bold text-red-400">
                      {pair.results.avgLoss.toFixed(2)} R
                    </p>
                  </div>

                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">⚖️</span> PROFIT FACTOR
                    </p>
                    <p className="text-2xl font-bold text-green-400">
                      {pair.results.profitFactor.toFixed(2)}
                    </p>
                  </div>

                  <div className="bg-neutral-800 rounded-lg p-4">
                    <p className="text-xs text-neutral-400 mb-1 flex items-center gap-2">
                      <span className="text-lg">📊</span> EXPECTANCY
                    </p>
                    <p className="text-2xl font-bold text-green-400">
                      {pair.results.expectancy.toFixed(2)} R
                    </p>
                  </div>
                </div>

                <div className="bg-neutral-800 rounded-lg p-4 mt-4">
                  <p className="text-xs text-neutral-400 mb-1">MAX DRAWDOWN</p>
                  <p className="text-2xl font-bold text-red-400">
                    {pair.results.maxDrawdown.toFixed(1)}%
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-neutral-800 pt-8">
            <h3 className="text-center text-neutral-400 text-sm mb-6">COMBINED PORTFOLIO</h3>

            <div className="grid grid-cols-4 gap-4">
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <p className="text-xs text-neutral-400 mb-2 flex items-center gap-2">
                  <span className="text-lg">📊</span> TOTAL TRADES
                </p>
                <p className="text-3xl font-bold">{combined.totalTrades}</p>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <p className="text-xs text-neutral-400 mb-2 flex items-center gap-2">
                  <span className="text-lg">%</span> OVERALL WIN RATE
                </p>
                <p className="text-3xl font-bold text-green-400">
                  {combined.avgWinRate.toFixed(1)}%
                </p>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <p className="text-xs text-neutral-400 mb-2 flex items-center gap-2">
                  <span className="text-lg">📊</span> TOTAL P/L
                </p>
                <p className="text-3xl font-bold text-green-400">
                  {combined.totalPL > 0 ? '+' : ''}{combined.totalPL.toFixed(2)}R
                </p>
              </div>

              <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-6">
                <p className="text-xs text-neutral-400 mb-2 flex items-center gap-2">
                  <span className="text-lg">⭕</span> EXPECTANCY
                </p>
                <p className="text-3xl font-bold text-green-400">
                  {combined.avgExpectancy.toFixed(2)} R
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default TradingStrategyAnalyzer;