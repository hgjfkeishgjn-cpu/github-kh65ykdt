import { useState, useEffect } from 'react';

// Simulated real-time tracking prices for the ticker & charts
export function useGetMarketPrices() {
  const [data, setData] = useState([
    {
      id: '1',
      symbol: 'XAUUSD',
      name: 'Gold',
      price: 2342.5,
      change: 0.45,
      changePercent: 0.02,
    },
    {
      id: '2',
      symbol: 'EURUSD',
      name: 'EUR / USD',
      price: 1.0852,
      change: -0.0012,
      changePercent: -0.11,
    },
    {
      id: '3',
      symbol: 'BTCUSD',
      name: 'Bitcoin',
      price: 67250.0,
      change: 1250.0,
      changePercent: 1.89,
    },
  ]);

  // Keep the dashboard alive with small price movements
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((asset) => {
          const variance = (Math.random() - 0.5) * (asset.price * 0.001);
          return {
            ...asset,
            price: Number(
              (asset.price + variance).toFixed(
                asset.symbol.includes('USD') && !asset.symbol.includes('BTC')
                  ? 4
                  : 2
              )
            ),
          };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return { data, isLoading: false, error: null };
}

// Simulated active signal generators for the dashboard lists
export function useGetTrendingAssets() {
  const data = [
    {
      id: '1',
      symbol: 'XAUUSD',
      name: 'Gold',
      volume24h: '2.4B',
      timeframe: 'H4',
      signal: 'STRONG BUY',
    },
    {
      id: '3',
      symbol: 'BTCUSD',
      name: 'Bitcoin',
      volume24h: '32.1B',
      timeframe: 'M15',
      signal: 'BUY',
    },
  ];
  return { data, isLoading: false, error: null };
}
