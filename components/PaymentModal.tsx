
import React, { useState } from 'react';
import { SubscriptionPlan } from '../types';

interface Props {
  plan: SubscriptionPlan;
  price: string;
  onClose: () => void;
  onUpload: (screenshot: string) => void;
}

export const PaymentModal: React.FC<Props> = ({ plan, price, onClose, onUpload }) => {
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!screenshot) return;
    setIsUploading(true);
    // Simulate API delay
    setTimeout(() => {
      onUpload(screenshot);
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-8 shadow-2xl">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold">Upgrade to {plan}</h2>
            <p className="text-slate-400 text-sm">Secure payment via Easypaisa / JazzCash</p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <div className="text-xs text-slate-500 uppercase font-semibold mb-2">Amount to pay</div>
            <div className="text-2xl font-bold text-indigo-400">{price}</div>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-lg flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Easypaisa / JazzCash</div>
                <div className="text-lg font-mono text-indigo-400">03052332590</div>
              </div>
              <div className="bg-indigo-500/10 p-2 rounded text-[10px] text-indigo-400 uppercase font-bold tracking-widest">Pakistan</div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed italic">
              Please send the total amount to the account above and upload the transaction screenshot below for verification.
            </p>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-300">Transaction Screenshot</label>
            <div className="relative group">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${screenshot ? 'border-indigo-500 bg-indigo-500/5' : 'border-slate-700 group-hover:border-slate-500'}`}>
                {screenshot ? (
                  <div className="flex flex-col items-center gap-2">
                    <svg className="w-8 h-8 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-indigo-400 font-medium">Screenshot Selected</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-500">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm">Click to upload screenshot</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!screenshot || isUploading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
          >
            {isUploading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : 'Submit for Verification'}
          </button>
        </div>
      </div>
    </div>
  );
};
