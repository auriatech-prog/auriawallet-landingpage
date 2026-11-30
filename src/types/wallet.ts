export type CurrencyCode = 'ARS' | 'USD' | 'EUR';

export interface ExchangeRates {
  USD_ARS: number;
  USD_EUR: number;
  EUR_ARS: number;
  EUR_USD: number;
  ARS_USD: number;
  ARS_EUR: number;
}

export interface DailyChanges {
  USD: number;
  EUR: number;
  ARS: number;
}

export interface WalletBalances {
  ARS: number;
  USD: number;
  EUR: number;
}

export type PhoneScreen = 'home' | 'trade' | 'convert' | 'activity' | 'receipt';

export interface ReceiptData {
  operation: string;
  paid: string;
  received: string;
  rate: string;
  date: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info';
}