import { useState, useCallback } from 'react';
import { useExchangeRates } from './hooks/useExchangeRates';
import type { CurrencyCode, PhoneScreen, ToastMessage } from './types/wallet';
import { Navbar } from './components/layout/Navbar';
import { HeroMarketSection } from './components/sections/HeroMarketSection';
import { PhonePrototype } from './components/phone/PhonePrototype';
import { CurrencySimulator } from './components/sections/CurrencySimulator';
import { BentoFeatures } from './components/sections/BentoFeatures';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { FooterCTA } from './components/layout/FooterCTA';
import { SignupModal } from './components/ui/SignupModal';
import { ToastContainer } from './components/ui/ToastContainer';

export function App() {
  const { rates, dailyChanges, providerStatus, lastUpdated, flashState } = useExchangeRates();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Estado sincronizado entre Hero Board, Simulador y Prototipo Smartphone
  const [simFrom, setSimFrom] = useState<CurrencyCode>('USD');
  const [simTo, setSimTo] = useState<CurrencyCode>('ARS');
  const [phoneScreen, setPhoneScreen] = useState<PhoneScreen>('home');
  const [tradeDirection, setTradeDirection] = useState<'comprar' | 'vender'>('comprar');

  const showToast = useCallback((message: string, type: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const handleSelectCurrencyFromBoard = (currency: CurrencyCode) => {
    setSimFrom(currency);
    setSimTo(currency === 'ARS' ? 'USD' : 'ARS');

    if (currency === 'EUR') {
      setPhoneScreen('convert');
    } else {
      setTradeDirection('comprar');
      setPhoneScreen('trade');
    }

    const simEl = document.getElementById('simulador');
    if (simEl) {
      simEl.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Cotización ${currency} preseleccionada en el simulador`, 'success');
  };

  return (
    <div className="min-h-screen bg-emeraldDeep text-white">
      <ToastContainer toasts={toasts} />

      <SignupModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() =>
          showToast(
            '¡Bienvenido a Auria Wallet! Tus billeteras ARS, USD y EUR han sido activadas.',
            'success'
          )
        }
      />

      <Navbar onOpenModal={() => setIsModalOpen(true)} />

      <main>
        <HeroMarketSection
          rates={rates}
          dailyChanges={dailyChanges}
          providerStatus={providerStatus}
          lastUpdated={lastUpdated}
          flashState={flashState}
          onSelectCurrency={handleSelectCurrencyFromBoard}
        />

        <PhonePrototype
          rates={rates}
          activeScreen={phoneScreen}
          onScreenChange={setPhoneScreen}
          tradeDirection={tradeDirection}
          onTradeDirectionChange={setTradeDirection}
          onShowToast={showToast}
        />

        <CurrencySimulator
          rates={rates}
          fromCurrency={simFrom}
          toCurrency={simTo}
          onFromCurrencyChange={setSimFrom}
          onToCurrencyChange={setSimTo}
          onOpenModal={() => setIsModalOpen(true)}
        />

        <BentoFeatures rates={rates} />

        <ArchitectureSection />
      </main>

      <FooterCTA onOpenModal={() => setIsModalOpen(true)} />
    </div>
  );
}

export default App;