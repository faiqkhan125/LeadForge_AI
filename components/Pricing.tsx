
import React from 'react';
import { SubscriptionPlan, User, PlanStatus } from '../types';

interface Props {
  user: User;
  onUpgrade: (plan: SubscriptionPlan) => void;
}

export const Pricing: React.FC<Props> = ({ user, onUpgrade }) => {
  const plans = [
    {
      type: SubscriptionPlan.FREE,
      price: '$0',
      period: 'forever',
      leads: '100 leads / month',
      features: [
        'Global Lead Extraction',
        'Website Crawler Access',
        'Email Extraction Engine',
        'CSV Export Support',
        'Community Support'
      ],
      buttonText: user.plan === SubscriptionPlan.FREE ? 'Current Plan' : 'Free Plan',
      highlight: false
    },
    {
      type: SubscriptionPlan.MONTHLY,
      price: '$10',
      period: 'per month',
      leads: '1,000 leads / month',
      features: [
        'Everything in Free',
        'Increased Lead Limit',
        'Advanced Verification',
        'Priority Processing',
        'Email Support'
      ],
      buttonText: user.plan === SubscriptionPlan.MONTHLY ? 'Current Plan' : 'Upgrade Monthly',
      highlight: true
    },
    {
      type: SubscriptionPlan.YEARLY,
      price: '$100',
      period: 'per year',
      leads: 'Unlimited* Leads',
      features: [
        'Everything in Monthly',
        'Unlimited Extraction',
        'Fair Use Monitoring',
        'Best Value (2 Months Free)',
        'Early Access Features'
      ],
      buttonText: user.plan === SubscriptionPlan.YEARLY ? 'Current Plan' : 'Get Yearly Access',
      highlight: false,
      badge: 'Best Value'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Choose Your <span className="gradient-text">Forging Power</span></h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Scale your lead generation with our flexible plans. All payments are verified securely.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.type}
            className={`relative glass-effect rounded-3xl p-8 border transition-all duration-300 hover:scale-[1.02] ${plan.highlight ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10' : 'border-slate-800'}`}
          >
            {plan.badge && (
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                {plan.badge}
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-2">{plan.type}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-slate-500 text-sm">{plan.period}</span>
              </div>
              <div className="mt-4 p-2 rounded-lg bg-indigo-500/5 border border-indigo-500/10 text-indigo-400 text-sm font-semibold text-center">
                {plan.leads}
              </div>
            </div>

            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <svg className="w-5 h-5 text-indigo-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => plan.type !== SubscriptionPlan.FREE && onUpgrade(plan.type)}
              disabled={user.plan === plan.type || (user.planStatus === PlanStatus.PENDING_VERIFICATION && plan.type !== SubscriptionPlan.FREE)}
              className={`w-full py-3 rounded-xl font-bold transition-all ${
                user.plan === plan.type 
                  ? 'bg-slate-800 text-slate-500 cursor-default' 
                  : plan.highlight 
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20' 
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
              }`}
            >
              {user.plan === plan.type && user.planStatus === PlanStatus.PENDING_VERIFICATION ? 'Verification Pending' : plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-20 glass-effect rounded-2xl p-8 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold mb-1">Custom Enterprise Solutions</h3>
          <p className="text-slate-400 text-sm">Need higher limits or API white-labeling?</p>
        </div>
        <button className="px-8 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-slate-200 transition-colors">
          Contact Sales
        </button>
      </div>
    </div>
  );
};
