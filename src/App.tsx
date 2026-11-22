/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import DemoModal from './components/DemoModal';
import DevelopersScreen from './components/DevelopersScreen';
import Footer from './components/Footer';
import GatewayScreen from './components/GatewayScreen';
import HomeScreen from './components/HomeScreen';
import Navbar from './components/Navbar';
import PayoutsScreen from './components/PayoutsScreen';
import PortalScreen from './components/PortalScreen';
import RetailScreen from './components/RetailScreen';
import { INITIAL_PAYOUTS, INITIAL_TRANSACTIONS } from './data/mockData';
import { PayoutRecord, PortalTab, ScreenId, TransactionItem } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [portalTab, setPortalTab] = useState<PortalTab>('kyc');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [merchantBusinessName, setMerchantBusinessName] = useState('Indiranagar Roastery Pvt Ltd');
  const [availableBalance, setAvailableBalance] = useState(284500);
  const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
  const [payouts, setPayouts] = useState<PayoutRecord[]>(INITIAL_PAYOUTS);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeScreen]);

  const handleNavigate = (screen: ScreenId, nextPortalTab?: PortalTab) => {
    setActiveScreen(screen);
    if (nextPortalTab) {
      setPortalTab(nextPortalTab);
    } else if (screen === 'portal') {
      setPortalTab(isLoggedIn ? 'dashboard' : 'login');
    }
  };

  const handleAddTransaction = (txn: TransactionItem) => {
    setTransactions((prev) => [txn, ...prev]);
    if (txn.rail !== 'IMPS Payout') {
      setAvailableBalance((prev) => prev + txn.amountInr);
    }
  };

  const handleAddPayout = (record: PayoutRecord, txn: TransactionItem) => {
    setPayouts((prev) => [record, ...prev]);
    setTransactions((prev) => [txn, ...prev]);
  };

  const handleLoginSuccess = (businessName: string) => {
    setMerchantBusinessName(businessName);
    setIsLoggedIn(true);
    setPortalTab('dashboard');
    setActiveScreen('portal');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPortalTab('login');
  };

  const handleSettleNow = () => {
    setAvailableBalance(0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar activeScreen={activeScreen} isLoggedIn={isLoggedIn} onNavigate={handleNavigate} />

      <main className="flex-1 flex flex-col">
        {activeScreen === 'home' && (
          <HomeScreen onNavigate={handleNavigate} onOpenDemo={() => setDemoModalOpen(true)} />
        )}

        {activeScreen === 'gateway' && (
          <GatewayScreen onAddTransaction={handleAddTransaction} onNavigate={handleNavigate} />
        )}

        {activeScreen === 'payouts' && (
          <PayoutsScreen payouts={payouts} onAddPayout={handleAddPayout} />
        )}

        {activeScreen === 'retail' && <RetailScreen onAddTransaction={handleAddTransaction} />}

        {activeScreen === 'developers' && <DevelopersScreen />}

        {activeScreen === 'portal' && (
          <PortalScreen
            activeTab={portalTab}
            isLoggedIn={isLoggedIn}
            merchantBusinessName={merchantBusinessName}
            availableBalance={availableBalance}
            transactions={transactions}
            onTabChange={setPortalTab}
            onLoginSuccess={handleLoginSuccess}
            onLogout={handleLogout}
            onSettleNow={handleSettleNow}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={(screen) => handleNavigate(screen)} />
      <DemoModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
    </div>
  );
}
