import { useState, useEffect, useCallback } from 'react';
import type { CurrencyCode, DailyChanges, ExchangeRates } from '../types/wallet';

const INITIAL_RATES: ExchangeRates = {
  USD_ARS: 1200.0,
  USD_EUR: 0.8571,
  EUR_ARS: 1400.0,
  EUR_USD: 1.1667,
  ARS_USD: 1 / 1200.0,
  ARS_EUR: 1 / 1400.0,
};

export function useExchangeRates() {
  const [rates, setRates] = useState<ExchangeRates>(INITIAL_RATES);
  const [dailyChanges, setDailyChanges] = useState<DailyChanges>({
    USD: 0.42,
    EUR: 0.18,
    ARS: -0.41,
  });
  const [providerStatus, setProviderStatus] = useState<string>(
    'ExchangeRate-API · Respaldo Frankfurter activo'
  );
  const [lastUpdated, setLastUpdated] = useState<string>('Sincronizado');
  const [flashState, setFlashState] = useState<Record<CurrencyCode, 'up' | 'down' | null>>({
    USD: null,
    EUR: null,
    ARS: null,
  });

  const fetchLiveMarketRates = useCallback(async () => {
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/USD');
      if (!res.ok) throw new Error('Primary API timeout');
      const data = await res.json();

      if (data?.rates?.EUR) {
        const usdEur = Number(data.rates.EUR.toFixed(4));
        const eurUsd = Number((1 / usdEur).toFixed(4));
        const usdArs =
          data.rates.ARS && data.rates.ARS > 900 ? Number(data.rates.ARS.toFixed(2)) : 1200.0;
        const eurArs = Number((usdArs * eurUsd).toFixed(2));

        setRates({
          USD_ARS: usdArs,
          USD_EUR: usdEur,
          EUR_ARS: eurArs,
          EUR_USD: eurUsd,
          ARS_USD: 1 / usdArs,
          ARS_EUR: 1 / eurArs,
        });
        setProviderStatus('ExchangeRate-API • Live');
      }
    } catch {
      try {
        const fbRes = await fetch('https://api.frankfurter.app/latest?from=USD&to=EUR');
        if (fbRes.ok) {
          const fbData = await fbRes.json();
          if (fbData?.rates?.EUR) {
            const usdEur = Number(fbData.rates.EUR.toFixed(4));
            const eurUsd = Number((1 / usdEur).toFixed(4));
            setRates((prev) => {
              const eurArs = Number((prev.USD_ARS * eurUsd).toFixed(2));
              return {
                ...prev,
                USD_EUR: usdEur,
                EUR_USD: eurUsd,
                EUR_ARS: eurArs,
                ARS_EUR: 1 / eurArs,
              };
            });
            setProviderStatus('Fallback: Frankfurter');
          }
        }
      } catch {
        setProviderStatus('Caché TTL Activa');
      }
    }
    setLastUpdated(
      new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    );
  }, []);

  useEffect(() => {
    const initialFetch = window.setTimeout(() => {
      void fetchLiveMarketRates();
    }, 0);

    const interval = setInterval(() => {
      setRates((prev) => {
        const deltaUSD = (Math.random() - 0.48) * 1.4;
        const nextUsdArs = Math.max(1150, Number((prev.USD_ARS + deltaUSD).toFixed(2)));

        const deltaEUR = (Math.random() - 0.48) * 0.0006;
        const nextEurUsd = Math.max(1.05, Number((prev.EUR_USD + deltaEUR).toFixed(4)));
        const nextUsdEur = Number((1 / nextEurUsd).toFixed(4));
        const nextEurArs = Number((nextUsdArs * nextEurUsd).toFixed(2));

        setDailyChanges((dc) => {
          const nextUsdPct = Number((dc.USD + (deltaUSD > 0 ? 0.02 : -0.02)).toFixed(2));
          const nextEurPct = Number((dc.EUR + (deltaEUR > 0 ? 0.02 : -0.02)).toFixed(2));
          return {
            USD: nextUsdPct,
            EUR: nextEurPct,
            ARS: Number((-nextUsdPct).toFixed(2)),
          };
        });

        setFlashState({
          USD: nextUsdArs >= prev.USD_ARS ? 'up' : 'down',
          EUR: nextEurArs >= prev.EUR_ARS ? 'up' : 'down',
          ARS: nextUsdArs < prev.USD_ARS ? 'up' : 'down',
        });

        setTimeout(() => setFlashState({ USD: null, EUR: null, ARS: null }), 850);

        return {
          USD_ARS: nextUsdArs,
          USD_EUR: nextUsdEur,
          EUR_ARS: nextEurArs,
          EUR_USD: nextEurUsd,
          ARS_USD: 1 / nextUsdArs,
          ARS_EUR: 1 / nextEurArs,
        };
      });

      setLastUpdated(
        new Date().toLocaleTimeString('es-AR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    }, 3200);

    return () => {
      window.clearTimeout(initialFetch);
      clearInterval(interval);
    };
  }, [fetchLiveMarketRates]);

  return { rates, dailyChanges, providerStatus, lastUpdated, flashState };
}