
import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col shadow-2xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 21.48V11" />
            </svg>
            Privacy Policy
          </h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors p-1">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto scrollbar-hide text-slate-300 space-y-6 text-sm leading-relaxed">
          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">1. Data Sourcing & Collection</h3>
            <p>
              LeadForge AI sources business information exclusively from public-domain data nodes, primarily OpenStreetMap (OSM). We collect business names, categories, physical addresses, and publicly listed URLs. Our engine does not bypass privacy controls or access non-public databases.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">2. Ethical Web Crawling</h3>
            <p>
              Our automated crawlers identify business contact points by visiting the publicly accessible websites listed in our source data. We respect robots.txt protocols and do not scrape personal profiles, private individuals, or social media data that is gated by authentication.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">3. B2B Email Identification</h3>
            <p>
              We specifically target professional B2B email addresses (e.g., info@, contact@, sales@). Our system actively filters out generic personal providers (Gmail, Yahoo, etc.) to ensure our users receive only professional-grade intelligence.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">4. User Responsibility & Compliance</h3>
            <p>
              Users of LeadForge AI are responsible for ensuring their outreach campaigns comply with local and international regulations, including but not limited to GDPR (EU), CAN-SPAM (USA), and CASL (Canada). We provide data for legitimate business-to-business interest.
            </p>
          </section>

          <section>
            <h3 className="text-white font-bold mb-2 uppercase tracking-wider text-xs">5. Data Retention</h3>
            <p>
              Search results and lead lists are stored securely in your encrypted user session. We do not sell or trade your specific search queries or exported lead lists to third parties.
            </p>
          </section>

          <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-xl p-4 text-xs italic text-indigo-400">
            Last Updated: May 2024. For further inquiries regarding our data practices, please contact our legal department at legal@leadforge.ai.
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
