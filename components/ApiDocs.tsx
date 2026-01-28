
import React from 'react';

export const ApiDocs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold mb-4">Developer <span className="gradient-text">API Reference</span></h1>
        <p className="text-slate-400 max-w-2xl">
          Build powerful integrations using the LeadForge AI engine. Our REST API allows you to programmatically extract, verify, and export B2B leads from around the globe.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="sticky top-24 space-y-2 text-sm">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Introduction</h3>
            <a href="#authentication" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Authentication</a>
            <a href="#rate-limits" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Rate Limits</a>
            
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-8 mb-4">Endpoints</h3>
            <a href="#search-leads" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Search Leads</a>
            <a href="#export-leads" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Export CSV</a>
            <a href="#user-usage" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Usage & Limits</a>
            
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-8 mb-4">Legal</h3>
            <a href="#compliance" className="block px-3 py-2 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">Data Compliance</a>
          </nav>
        </div>

        {/* Documentation Content */}
        <div className="lg:col-span-3 space-y-16">
          
          {/* Authentication */}
          <section id="authentication" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6">Authentication</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              All API requests must be authenticated using an API Key provided in your dashboard. Include the key in the <code>Authorization</code> header.
            </p>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 font-mono text-sm overflow-x-auto">
              <span className="text-indigo-400">Authorization:</span> Bearer <span className="text-emerald-400">LF_PRO_ABC123XYZ789</span>
            </div>
          </section>

          {/* Rate Limits */}
          <section id="rate-limits" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6">Rate Limits & Plans</h2>
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-800/50 text-slate-400 uppercase text-xs">
                  <tr>
                    <th className="px-6 py-4">Plan</th>
                    <th className="px-6 py-4">Burst Rate</th>
                    <th className="px-6 py-4">Monthly Quota</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  <tr>
                    <td className="px-6 py-4 font-semibold">Free</td>
                    <td className="px-6 py-4">5 requests/min</td>
                    <td className="px-6 py-4">100 Leads</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-semibold text-indigo-400">Monthly</td>
                    <td className="px-6 py-4">60 requests/min</td>
                    <td className="px-6 py-4">1,000 Leads</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-semibold text-purple-400">Yearly</td>
                    <td className="px-6 py-4">300 requests/min</td>
                    <td className="px-6 py-4">Unlimited*</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Search Leads */}
          <section id="search-leads" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs font-bold border border-emerald-500/20 uppercase">POST</span>
              <h2 className="text-2xl font-bold">Search Leads</h2>
            </div>
            <p className="text-slate-400 mb-6">Extract business data and verified emails from a specific location.</p>
            
            <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden mb-6">
              <div className="bg-slate-900 px-4 py-2 text-xs font-mono text-slate-500 border-b border-slate-800">Endpoint URL</div>
              <div className="p-4 font-mono text-sm text-slate-300">https://api.leadforge.ai/v1/leads/search</div>
            </div>

            <h3 className="font-semibold mb-4 text-slate-200">Request Body</h3>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 font-mono text-sm text-slate-300 mb-8">
              <pre>{`{
  "country": "United Kingdom",
  "city": "London",
  "category": "restaurant",
  "include_emails": true,
  "deep_verify": true
}`}</pre>
            </div>

            <h3 className="font-semibold mb-4 text-slate-200">Example Response</h3>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 font-mono text-sm text-slate-300">
              <pre>{`{
  "status": "success",
  "total_found": 50,
  "leads": [
    {
      "id": "10429402",
      "name": "The Golden Grill",
      "address": "12 Baker St, London NW1 6XE",
      "website": "https://goldengrill.uk",
      "emails": ["info@goldengrill.uk", "booking@goldengrill.uk"],
      "verification": "Likely Valid"
    }
  ]
}`}</pre>
            </div>
          </section>

          {/* Export CSV */}
          <section id="export-leads" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded text-xs font-bold border border-indigo-500/20 uppercase">GET</span>
              <h2 className="text-2xl font-bold">Export leads</h2>
            </div>
            <p className="text-slate-400 mb-6">Retrieve a pre-formatted CSV file of your most recent search results.</p>
            <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
               <div className="bg-slate-900 px-4 py-2 text-xs font-mono text-slate-500 border-b border-slate-800">Endpoint URL</div>
               <div className="p-4 font-mono text-sm text-slate-300">https://api.leadforge.ai/v1/leads/export?format=csv</div>
            </div>
          </section>

          {/* Usage & Limits */}
          <section id="user-usage" className="scroll-mt-24">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-indigo-500/10 text-indigo-400 px-2 py-1 rounded text-xs font-bold border border-indigo-500/20 uppercase">GET</span>
              <h2 className="text-2xl font-bold">Usage & Limits</h2>
            </div>
            <p className="text-slate-400 mb-6">Check your current plan status and remaining lead credits.</p>
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 font-mono text-sm text-slate-300">
              <pre>{`{
  "plan": "Monthly",
  "status": "Active",
  "leads_used": 450,
  "lead_limit": 1000,
  "resets_in": "22 days"
}`}</pre>
            </div>
          </section>

          {/* Compliance */}
          <section id="compliance" className="scroll-mt-24 border-t border-slate-800 pt-16">
            <h2 className="text-2xl font-bold mb-6">Legal & Ethical Usage</h2>
            <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-8 space-y-4">
              <p className="text-amber-400/80 text-sm leading-relaxed">
                <strong>GDPR Notice:</strong> The LeadForge AI API only surfaces data from public nodes (OpenStreetMap) and public-facing business websites. You are responsible for ensuring your outreach campaigns comply with local cold-outreach laws (GDPR, CAN-SPAM, etc.).
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Automated crawling is performed with strict adherence to <code>robots.txt</code> protocols. We do not scrape private data, individual personal profiles, or paywalled information.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};
