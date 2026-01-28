
import React from 'react';
import { BusinessLead, EmailStatus } from '../types';

interface Props {
  leads: BusinessLead[];
}

export const LeadTable: React.FC<Props> = ({ leads }) => {
  const getStatusColor = (status: EmailStatus) => {
    switch (status) {
      case EmailStatus.VALID: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case EmailStatus.RISKY: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case EmailStatus.INVALID: return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm scrollbar-hide">
      <table className="w-full text-left border-collapse min-w-[700px] lg:min-w-full">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-800/40">
            <th className="px-5 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Business Detail</th>
            <th className="px-5 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</th>
            <th className="px-5 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Website</th>
            <th className="px-5 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Direct Emails</th>
            <th className="px-5 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Verification</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {leads.map((lead) => (
            <tr key={lead.id} className="hover:bg-indigo-500/[0.03] transition-colors group">
              <td className="px-5 py-5">
                <div className="font-bold text-slate-100 group-hover:text-indigo-300 transition-colors text-sm">{lead.name}</div>
                <div className="text-[11px] text-slate-500 mt-1 truncate max-w-[200px] sm:max-w-xs">{lead.address}</div>
              </td>
              <td className="px-5 py-5">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-tighter">
                  {lead.category.replace(/_/g, ' ')}
                </span>
              </td>
              <td className="px-5 py-5">
                {lead.website ? (
                  <a href={lead.website} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1.5 transition-colors text-xs font-medium">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span className="truncate max-w-[100px] lg:max-w-[150px]">{lead.website.replace(/^https?:\/\/(www\.)?/, '')}</span>
                  </a>
                ) : (
                  <span className="text-slate-600 text-xs italic">N/A</span>
                )}
              </td>
              <td className="px-5 py-5">
                <div className="flex flex-col gap-0.5">
                  {lead.emails.length > 0 ? lead.emails.slice(0, 2).map((email, i) => (
                    <span key={i} className="text-[11px] text-slate-300 font-mono tracking-tight">{email}{i < lead.emails.length - 1 && lead.emails.length < 3 ? '' : ''}</span>
                  )) : (
                    <span className="text-slate-600 italic text-[11px]">No public emails</span>
                  )}
                  {lead.emails.length > 2 && (
                    <span className="text-[9px] text-indigo-500 font-bold uppercase tracking-widest mt-1">+{lead.emails.length - 2} more</span>
                  )}
                </div>
              </td>
              <td className="px-5 py-5 text-right">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </td>
            </tr>
          ))}
          {leads.length === 0 && (
            <tr>
              <td colSpan={5} className="px-6 py-20 text-center text-slate-500">
                <div className="flex flex-col items-center gap-3 opacity-30">
                  <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="text-sm font-bold uppercase tracking-widest">No matching B2B leads</span>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
