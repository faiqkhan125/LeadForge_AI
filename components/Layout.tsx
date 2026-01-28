
import React, { useState } from 'react';
import { User } from '../types';
import { PrivacyModal } from './PrivacyModal.tsx';
import { TermsModal } from './TermsModal.tsx';

interface Props {
  children: React.ReactNode;
  onNavigate: (view: 'landing' | 'dashboard' | 'pricing' | 'api-docs' | 'auth') => void;
  currentUser: User | null;
  onLogout: () => void;
}

export const Layout: React.FC<Props> = ({ children, onNavigate, currentUser, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleNavigate = (view: any) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-[100]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavigate('landing')}>
              <div className="bg-indigo-600 p-2 rounded-lg">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-lg sm:text-xl font-bold tracking-tight">LeadForge <span className="text-indigo-500">AI</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
              <button onClick={() => handleNavigate('dashboard')} className="hover:text-white transition-colors">Dashboard</button>
              <button onClick={() => handleNavigate('pricing')} className="hover:text-white transition-colors">Pricing</button>
              <button onClick={() => handleNavigate('api-docs')} className="hover:text-white transition-colors">API Docs</button>
              
              {currentUser ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-full border border-slate-700">
                    <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-xs text-slate-200">{currentUser.name}</span>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => handleNavigate('auth')}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-full transition-all shadow-lg shadow-indigo-500/20"
                >
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-400 hover:text-white p-2"
                aria-label="Toggle navigation"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-effect border-b border-slate-800 absolute w-full left-0 top-16 z-[99] p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
            <button onClick={() => handleNavigate('dashboard')} className="text-left py-2 px-4 hover:bg-slate-800 rounded-lg text-slate-300">Dashboard</button>
            <button onClick={() => handleNavigate('pricing')} className="text-left py-2 px-4 hover:bg-slate-800 rounded-lg text-slate-300">Pricing</button>
            <button onClick={() => handleNavigate('api-docs')} className="text-left py-2 px-4 hover:bg-slate-800 rounded-lg text-slate-300">API Docs</button>
            <hr className="border-slate-800" />
            {currentUser ? (
              <>
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-200">{currentUser.name}</span>
                    <span className="text-[10px] text-slate-500 uppercase">{currentUser.plan} Plan</span>
                  </div>
                </div>
                <button 
                  onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                  className="text-left py-2 px-4 text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button 
                onClick={() => handleNavigate('auth')}
                className="bg-indigo-600 text-white px-4 py-3 rounded-xl font-bold text-center"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <div className="bg-indigo-600 p-1.5 rounded-md">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="font-bold">LeadForge AI</span>
              </div>
              <p className="text-slate-500 text-xs max-w-sm mx-auto md:mx-0">
                Next-generation lead generation and business intelligence platform powered by open data and ethical extraction.
              </p>
            </div>
            <div className="text-center md:text-right">
              <p className="text-slate-500 text-xs">
                © 2024 LeadForge AI. All data is sourced legally from public records.
              </p>
              <div className="flex justify-center md:justify-end gap-6 mt-4 text-slate-600 text-[10px] uppercase font-bold tracking-widest">
                <button 
                  onClick={() => setIsPrivacyOpen(true)}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Privacy Policy
                </button>
                <button 
                  onClick={() => setIsTermsOpen(true)}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Terms of Service
                </button>
                <a href="#" className="hover:text-indigo-400 transition-colors">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
    </div>
  );
};
