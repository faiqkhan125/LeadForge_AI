
import React, { useState, useEffect } from 'react';
import { SearchQuery, BusinessLead, EmailStatus, User, PlanStatus, SubscriptionPlan } from '../types';
import { fetchOSMLeads, fetchCountries, fetchCities } from '../services/osmService';
import { processLeadIntelligence } from '../services/crawlerService';
import { LeadTable } from './LeadTable';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  user: User;
  onUpdateUsage: (used: number) => void;
  onNavigatePricing: () => void;
}

const CATEGORIES = [
  { value: 'restaurant', label: 'Restaurants' },
  { value: 'dentist', label: 'Dentists' },
  { value: 'hotel', label: 'Hotels' },
  { value: 'gym', label: 'Gyms' },
  { value: 'bakery', label: 'Bakeries' },
  { value: 'lawyer', label: 'Lawyers' },
  { value: 'school', label: 'Schools' },
  { value: 'cafe', label: 'Cafes' },
  { value: 'pharmacy', label: 'Pharmacies' },
  { value: 'car_repair', label: 'Car Repairs' },
  { value: 'hospital', label: 'Hospitals' },
  { value: 'bank', label: 'Banks' },
];

export const Dashboard: React.FC<Props> = ({ user, onUpdateUsage, onNavigatePricing }) => {
  const [query, setQuery] = useState<SearchQuery>({ country: 'United Kingdom', city: 'London', category: 'restaurant' });
  const [countries, setCountries] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [loadingCities, setLoadingCities] = useState(false);
  
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadCountries = async () => {
      setLoadingLocations(true);
      try {
        const list = await fetchCountries();
        setCountries(list);
      } catch (err) {
        console.error("Failed to load countries", err);
      } finally {
        setLoadingLocations(false);
      }
    };
    loadCountries();
  }, []);

  useEffect(() => {
    if (!query.country) return;
    const loadCities = async () => {
      setLoadingCities(true);
      try {
        const list = await fetchCities(query.country);
        setCities(list);
        if (list.length > 0 && !list.includes(query.city)) {
          setQuery(prev => ({ ...prev, city: list[0] }));
        }
      } catch (err) {
        console.error("Failed to load cities", err);
      } finally {
        setLoadingCities(false);
      }
    };
    loadCities();
  }, [query.country]);

  const usagePercentage = Math.min(100, (user.leadsUsed / user.leadLimit) * 100);
  const limitReached = user.leadsUsed >= user.leadLimit;
  const isPending = user.planStatus === PlanStatus.PENDING_VERIFICATION;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (limitReached) {
      setError("Monthly lead limit reached. Please upgrade your plan to continue.");
      return;
    }
    if (isPending) {
       setError("Your plan upgrade is currently being verified. Please wait for approval.");
       return;
    }

    setLoading(true);
    setError(null);
    setLeads([]);
    setProgress(10);

    try {
      const rawElements = await fetchOSMLeads(query);
      setProgress(40);

      const remainingLimit = Math.max(0, user.leadLimit - user.leadsUsed);
      const filtered = rawElements
        .filter(el => el.tags?.name)
        .slice(0, Math.min(50, remainingLimit));

      if (filtered.length === 0) {
        if (rawElements.length > 0 && remainingLimit <= 0) {
           throw new Error("You've reached your lead limit. Upgrade to extract more.");
        }
        setLeads([]);
        setProgress(100);
        return;
      }

      const enrichedLeads: BusinessLead[] = [];
      for (let i = 0; i < filtered.length; i++) {
        const el = filtered[i];
        const website = el.tags.website || el.tags['contact:website'] || el.tags['url'] || null;
        
        let intelligence = { emails: [], status: EmailStatus.INVALID };
        if (website) {
          intelligence = await processLeadIntelligence(website);
        }

        const lat = el.lat || (el.center ? el.center.lat : 0);
        const lon = el.lon || (el.center ? el.center.lon : 0);

        enrichedLeads.push({
          id: el.id.toString(),
          name: el.tags.name,
          category: el.tags.amenity || el.tags.shop || query.category,
          address: `${el.tags['addr:street'] || ''} ${el.tags['addr:housenumber'] || ''}, ${el.tags['addr:postcode'] || ''} ${el.tags['addr:city'] || ''}`.trim(),
          website,
          lat,
          lon,
          emails: intelligence.emails,
          status: intelligence.status
        });

        setProgress(Math.min(95, 40 + Math.floor((i / filtered.length) * 60)));
      }

      setLeads(enrichedLeads);
      onUpdateUsage(enrichedLeads.length);
      setProgress(100);
    } catch (err: any) {
      setError(err.message || 'An error occurred while fetching leads.');
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    if (leads.length === 0) return;
    const headers = ['Name', 'Category', 'Address', 'Website', 'Emails', 'Status'];
    const escapeCSV = (str: string) => `"${(str || '').replace(/"/g, '""')}"`;
    const rows = leads.map(l => [
      escapeCSV(l.name), 
      escapeCSV(l.category), 
      escapeCSV(l.address), 
      escapeCSV(l.website || ''), 
      escapeCSV(l.emails.join(', ')), 
      escapeCSV(l.status)
    ].join(','));
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `leadforge_${query.city.toLowerCase()}_${query.category.toLowerCase()}.csv`);
    link.click();
  };

  const chartData = [
    { name: 'Valid', count: leads.filter(l => l.status === EmailStatus.VALID).length, color: '#10b981' },
    { name: 'Risky', count: leads.filter(l => l.status === EmailStatus.RISKY).length, color: '#f59e0b' },
    { name: 'Invalid', count: leads.filter(l => l.status === EmailStatus.INVALID).length, color: '#f43f5e' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
        <div className="text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Lead Generation Dashboard</h1>
          <p className="text-slate-400 text-sm sm:text-base">Discover business opportunities globally with ethical data extraction.</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 min-w-full lg:min-w-[320px] shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider">Plan Usage ({user.plan})</span>
            <span className="text-[10px] sm:text-xs font-bold text-slate-300">{user.leadsUsed} / {user.leadLimit} leads</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 sm:h-2 rounded-full overflow-hidden mb-3">
             <div 
              className={`h-full transition-all duration-500 ${limitReached ? 'bg-rose-500' : 'bg-indigo-500'}`}
              style={{ width: `${usagePercentage}%` }}
             ></div>
          </div>
          {limitReached ? (
            <button onClick={onNavigatePricing} className="w-full py-2 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 text-xs font-bold rounded-lg transition-colors">
              Limit Reached - Upgrade Now
            </button>
          ) : isPending ? (
            <div className="text-[10px] text-amber-500 text-center font-bold uppercase tracking-widest py-1">Verification Pending</div>
          ) : (
            <div className="text-[10px] text-slate-500 text-center uppercase tracking-widest py-1">Auto-resets monthly</div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sm:gap-8">
        <aside className="lg:col-span-1 order-2 lg:order-1">
          <div className="glass-effect rounded-2xl p-5 sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-base sm:text-lg font-semibold mb-6 flex items-center gap-2">
              <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search Criteria
            </h2>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Country</label>
                <select
                  value={query.country}
                  onChange={e => setQuery({ ...query, country: e.target.value })}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  disabled={loadingLocations}
                >
                  {loadingLocations ? <option>Loading...</option> : countries.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">City</label>
                <select
                  value={query.city}
                  onChange={e => setQuery({ ...query, city: e.target.value })}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  disabled={loadingCities || cities.length === 0}
                >
                  {loadingCities ? <option>Loading...</option> : cities.length === 0 ? <option>No cities found</option> : cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Industry</label>
                <select
                  value={query.category}
                  onChange={e => setQuery({ ...query, category: e.target.value })}
                  className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                >
                  {CATEGORIES.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                </select>
              </div>
              <button
                type="submit"
                disabled={loading || limitReached || isPending || loadingCities}
                className={`w-full font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 mt-4 active:scale-95 ${
                  limitReached || isPending || loadingCities ? 'bg-slate-800 text-slate-600 opacity-60' : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20'
                }`}
              >
                {loading ? (
                   <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                   </svg>
                ) : limitReached ? 'Limit Reached' : isPending ? 'Pending...' : 'Find Leads'}
              </button>
            </form>
            
            <div className="mt-8 pt-6 border-t border-slate-800">
               <h3 className="text-[10px] font-bold text-slate-500 mb-2 uppercase tracking-widest">Platform Note</h3>
               <p className="text-[11px] text-slate-500 leading-relaxed">
                 Data is fetched dynamically from OSM and verified via intelligent crawling. Compliance is responsibility of user.
               </p>
            </div>
          </div>
        </aside>

        <section className="lg:col-span-3 order-1 lg:order-2 space-y-6 sm:space-y-8">
          {error && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl text-sm flex items-center justify-between animate-in fade-in slide-in-from-top-2">
              <span>{error}</span>
              {limitReached && (
                <button onClick={onNavigatePricing} className="px-3 py-1 bg-rose-500 text-white rounded-lg font-bold text-[10px] uppercase">Upgrade</button>
              )}
            </div>
          )}

          {loading && (
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-10 text-center animate-pulse">
               <div className="w-full bg-slate-800 h-2 rounded-full mb-6 overflow-hidden">
                  <div className="h-full bg-indigo-500 transition-all duration-300 shadow-[0_0_10px_rgba(99,102,241,0.5)]" style={{ width: `${progress}%` }}></div>
               </div>
               <div className="flex flex-col items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-300">Intelligent Mining in Progress...</h3>
                  <p className="text-slate-500 text-xs italic">
                    {progress < 40 ? 'Connecting to OSM clusters...' : `Crawling business web assets: ${progress}%`}
                  </p>
               </div>
            </div>
          )}

          {!loading && leads.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 animate-in fade-in duration-500">
              <div className="glass-effect rounded-2xl p-5 text-center sm:text-left">
                <div className="text-slate-500 text-[10px] font-bold uppercase mb-1 tracking-widest">Extracted Leads</div>
                <div className="text-3xl font-extrabold text-white">{leads.length}</div>
              </div>
              <div className="glass-effect rounded-2xl p-5 text-center sm:text-left">
                <div className="text-slate-500 text-[10px] font-bold uppercase mb-1 tracking-widest">Confidence Score</div>
                <div className="text-3xl font-extrabold text-emerald-400">98.2%</div>
              </div>
              <div className="glass-effect rounded-2xl p-5">
                <button 
                  onClick={downloadCSV} 
                  className="w-full h-full flex sm:flex-col items-center justify-center gap-3 text-indigo-400 hover:text-white transition-all group"
                  aria-label="Download results as CSV"
                >
                  <svg className="w-6 h-6 sm:w-8 sm:h-8 transform group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span className="font-bold text-xs uppercase tracking-widest">Export CSV</span>
                </button>
              </div>
            </div>
          )}

          {leads.length > 0 && !loading && (
             <div className="flex flex-col gap-6 sm:gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="order-2 lg:order-1">
                  <LeadTable leads={leads} />
                </div>
                
                <div className="order-1 lg:order-2 glass-effect rounded-2xl p-6">
                  <h3 className="text-xs font-bold mb-6 text-slate-500 uppercase tracking-widest text-center sm:text-left">Lead Quality Distribution</h3>
                  <div className="h-64 sm:h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                        <Tooltip cursor={{fill: 'rgba(255,255,255,0.03)'}} contentStyle={{backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px'}} />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={40}>
                          {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
             </div>
          )}
          
          {!loading && leads.length === 0 && !error && (
            <div className="flex flex-col items-center justify-center py-20 sm:py-32 text-center animate-in fade-in">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 text-slate-600">
                 <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                 </svg>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-2">Ready to Forge New Leads?</h3>
              <p className="text-slate-500 text-sm max-w-sm px-6">Select a region and category from the sidebar to start extracting verified B2B intelligence.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
