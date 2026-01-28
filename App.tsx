
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { Dashboard } from './components/Dashboard.tsx';
import { Pricing } from './components/Pricing.tsx';
import { PaymentModal } from './components/PaymentModal.tsx';
import { ApiDocs } from './components/ApiDocs.tsx';
import { Auth } from './components/Auth.tsx';
import { User, SubscriptionPlan, PlanStatus } from './types.ts';
import { authService } from './services/authService.ts';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'dashboard' | 'pricing' | 'api-docs' | 'auth'>('landing');
  const [user, setUser] = useState<User | null>(() => authService.getSession());
  const [activePayment, setActivePayment] = useState<SubscriptionPlan | null>(null);

  // Sync session to local storage only if authenticated
  useEffect(() => {
    if (user) {
      localStorage.setItem('leadforge_session', JSON.stringify(user));
    }
  }, [user]);

  const handleUpdateUsage = (newLeads: number) => {
    if (!user) return;
    setUser(prev => prev ? ({
      ...prev,
      leadsUsed: prev.leadsUsed + newLeads
    }) : null);
  };

  const handlePlanUpgrade = (plan: SubscriptionPlan) => {
    setActivePayment(plan);
  };

  const handlePaymentSubmission = (screenshot: string) => {
    if (!user) return;
    setUser(prev => prev ? ({
      ...prev,
      plan: activePayment || prev.plan,
      planStatus: PlanStatus.PENDING_VERIFICATION,
      paymentScreenshot: screenshot
    }) : null);
    setActivePayment(null);
    setView('dashboard');
  };

  const handleAuthSuccess = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setView('dashboard');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setView('landing');
  };

  // Simulated Admin approval
  useEffect(() => {
    if (user && user.planStatus === PlanStatus.PENDING_VERIFICATION) {
      const timer = setTimeout(() => {
        let newLimit = 100;
        if (user.plan === SubscriptionPlan.MONTHLY) newLimit = 1000;
        if (user.plan === SubscriptionPlan.YEARLY) newLimit = 100000;

        setUser(prev => prev ? ({
          ...prev,
          planStatus: PlanStatus.ACTIVE,
          leadLimit: newLimit
        }) : null);
      }, 10000);
      return () => clearTimeout(timer);
    }
  }, [user?.planStatus, user?.plan]);

  return (
    <Layout onNavigate={setView} currentUser={user} onLogout={handleLogout}>
      {view === 'landing' && <LandingPage onGetStarted={() => setView(user ? 'dashboard' : 'auth')} />}
      
      {view === 'dashboard' && (
        user ? (
          <Dashboard 
            user={user} 
            onUpdateUsage={handleUpdateUsage} 
            onNavigatePricing={() => setView('pricing')} 
          />
        ) : (
          <div className="flex items-center justify-center min-h-[60vh] animate-in fade-in">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">Access Restricted</h2>
              <p className="text-slate-400 mb-6">You need to be signed in to access the Lead Generation dashboard.</p>
              <button 
                onClick={() => setView('auth')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all"
              >
                Sign In Now
              </button>
            </div>
          </div>
        )
      )}

      {view === 'pricing' && (
        user ? (
          <Pricing user={user} onUpgrade={handlePlanUpgrade} />
        ) : (
          <div className="flex items-center justify-center min-h-[60vh] animate-in fade-in">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-4">View Plans</h2>
              <p className="text-slate-400 mb-6">Sign in to view and manage your subscription options.</p>
              <button 
                onClick={() => setView('auth')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold transition-all"
              >
                Sign In / Join Free
              </button>
            </div>
          </div>
        )
      )}

      {view === 'api-docs' && <ApiDocs />}
      {view === 'auth' && <Auth onAuthSuccess={handleAuthSuccess} onCancel={() => setView('landing')} />}
      
      {activePayment && (
        <PaymentModal 
          plan={activePayment} 
          price={activePayment === SubscriptionPlan.MONTHLY ? '$10' : '$100'} 
          onClose={() => setActivePayment(null)}
          onUpload={handlePaymentSubmission}
        />
      )}
    </Layout>
  );
};

export default App;
