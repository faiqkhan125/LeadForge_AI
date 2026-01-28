
import React from 'react';

interface Props {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<Props> = ({ onGetStarted }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-48 h-48 sm:w-96 sm:h-96 bg-indigo-600/20 blur-[60px] sm:blur-[120px] rounded-full -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-96 sm:h-96 bg-purple-600/20 blur-[60px] sm:blur-[120px] rounded-full -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-16 sm:pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] sm:text-xs font-semibold mb-6 sm:mb-8">
           <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Next-Gen Lead Generation is here
        </div>
        
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-4 sm:mb-6 leading-[1.15]">
          The Intelligent Way to <br className="hidden sm:block" />
          <span className="gradient-text">Forge B2B Relationships</span>
        </h1>
        
        <p className="text-base sm:text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4">
          Extract high-quality leads from across the globe. Powered by OpenStreetMap and intelligent web scraping, LeadForge AI finds verified business emails while staying 100% compliant.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-16 sm:mb-20 px-6 sm:px-0">
          <button 
            onClick={onGetStarted}
            className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-xl shadow-indigo-600/20 transform hover:-translate-y-0.5 active:scale-95"
          >
            Start Finding Leads
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl transition-all border border-slate-700">
            Book a Demo
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="relative max-w-5xl mx-auto px-2">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-20"></div>
          <div className="relative glass-effect rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl aspect-[16/9] sm:aspect-auto">
            <img 
              src="https://picsum.photos/1200/600?grayscale" 
              alt="LeadForge AI Dashboard Interface Preview" 
              className="w-full h-full object-cover grayscale opacity-20 mix-blend-overlay"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
               <div className="bg-slate-900/80 p-4 sm:p-8 rounded-2xl border border-slate-700 max-w-md backdrop-blur-sm">
                  <h2 className="text-base sm:text-lg font-bold mb-2">Real-time Global Search</h2>
                  <p className="text-xs sm:text-sm text-slate-400">Our engine scans millions of business nodes instantly to provide you with direct, verified contact points across any industry.</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-slate-900">
        <h2 className="sr-only">Core Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          <div className="text-center p-4">
             <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-indigo-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
             </div>
             <h3 className="text-xl font-bold mb-3">Global OSM Intelligence</h3>
             <p className="text-slate-400 text-sm sm:text-base">Leverage OpenStreetMap's massive database for accurate business locations, categories, and attributes worldwide.</p>
          </div>
          <div className="text-center p-4">
             <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-emerald-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 21.48V11" />
                </svg>
             </div>
             <h3 className="text-xl font-bold mb-3">Verified Contact Extraction</h3>
             <p className="text-slate-400 text-sm sm:text-base">Our proprietary crawler identifies and validates business emails using advanced MX and domain checks.</p>
          </div>
          <div className="text-center p-4">
             <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mx-auto mb-6 text-purple-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             <h3 className="text-xl font-bold mb-3">GDPR Compliant</h3>
             <p className="text-slate-400 text-sm sm:text-base">LeadForge AI only accesses public information, ensuring your outreach campaigns remain within legal boundaries.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
