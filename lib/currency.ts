export const CURRENCIES = {
  NGN: { symbol: '₦', name: 'Nigerian Naira' },
  ZAR: { symbol: 'R', name: 'South African Rand' },
  USD: { symbol: '$', name: 'US Dollar' },
} as const;

export type Currency = keyof typeof CURRENCIES;

export function formatCurrency(amount: number, currency: Currency = 'NGN'): string {
  const { symbol } = CURRENCIES[currency];
  return `${symbol}${(amount / 100).toFixed(2)}`;
}

export function convertCurrency(amount: number, from: Currency, to: Currency): number {
  // Simplified conversion rates (in production, use real-time rates)
  const rates: Record<Currency, number> = {
    NGN: 1,
    ZAR: 0.037, // 1 NGN = 0.037 ZAR
    USD: 0.0012, // 1 NGN = 0.0012 USD
  };
  
  const usdAmount = amount * rates[from];
  return Math.round(usdAmount / rates[to]);
}