
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Terms & Services
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors p-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto scrollbar-hide text-slate-300 space-y-6 text-sm leading-relaxed">
          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">1. Acceptance of Terms</h3>
            <p>
              By accessing and using LeadForge AI, you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use the platform. We reserve the right to update these terms at any time.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">2. Use of Service</h3>
            <p>
              LeadForge AI provides business intelligence data for B2B outreach purposes. You agree to use this service only for lawful purposes and in accordance with these Terms. You are prohibited from using the service to conduct any fraudulent activities or to send unsolicited bulk communications (spam).
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">3. Account & Subscription</h3>
            <p>
              Users are responsible for maintaining the confidentiality of their account credentials. Subscription plans (Free, Monthly, Yearly) come with specific lead limits. "Unlimited" leads are subject to our Fair Use Policy to ensure platform stability and prevent abuse.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">4. Intellectual Property</h3>
            <p>
              The LeadForge AI platform, including its software, engine, UI, and branding, is the exclusive property of LeadForge AI. You may not replicate, modify, or distribute any part of our service without explicit written consent.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">5. Limitation of Liability</h3>
            <p>
              LeadForge AI provides data "as is" and makes no warranties regarding the accuracy or completeness of the information extracted. We shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our platform.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">6. Termination</h3>
            <p>
              We reserve the right to suspend or terminate access to our platform for any user who violates these Terms, exhibits abusive behavior, or engages in unauthorized automated scraping of our proprietary dashboard.
            </p>
          </section>

          <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-4 text-xs italic text-indigo-400">
            Last Updated: May 2024. For questions regarding these terms, please contact us at support@leadforge.ai.
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
          >
            I Accept
          </button>
        </div>
      </div>
    </div>
  );
};
