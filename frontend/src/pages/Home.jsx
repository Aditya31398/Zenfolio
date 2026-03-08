import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white dark:bg-slate-900 group/design-root overflow-x-hidden pb-20">
      <div className="px-4 pt-6 pb-2">
        <div className="relative flex flex-col items-center justify-center bg-white dark:bg-slate-800 rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">Portfolio Sentiment</h3>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-slate-100 dark:text-slate-700" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="12"></circle>
              <circle className="text-primary" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeDasharray="502.4" strokeDashoffset="140" strokeLinecap="round" strokeWidth="12"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">72%</span>
              <span className="text-sm font-bold text-emerald-500">Bullish</span>
            </div>
          </div>
          <div className="mt-6 flex gap-8">
            <div className="text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">Fear Index</p>
              <p className="text-lg font-bold text-slate-900 dark:text-white">24</p>
            </div>
            <div className="h-10 w-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="text-center">
              <p className="text-xs text-slate-500 dark:text-slate-400">Market Momentum</p>
              <p className="text-lg font-bold text-emerald-500">+5.2%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pt-6 pb-2 flex justify-between items-end">
        <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">Market Movers</h2>
        <button className="text-primary text-sm font-bold">View all</button>
      </div>

      <div className="grid grid-cols-2 gap-3 px-4 pb-6">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-lg">currency_bitcoin</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-tighter">Bullish</span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">Bitcoin</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">$64,231.00</p>
          <div className="mt-4 h-8 w-full bg-primary/5 rounded flex items-end overflow-hidden">
             <div className="w-full h-full flex items-end gap-0.5 px-1">
              <div className="flex-1 bg-primary/40 h-[20%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[40%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[30%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[60%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[50%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary h-[90%] rounded-t-sm"></div>
            </div>
          </div>
          <p className="mt-2 text-[10px] font-medium text-emerald-500 flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">trending_up</span> +3.2%
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-lg">data_usage</span>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-tighter">Neutral</span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">Ethereum</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">$3,452.12</p>
          <div className="mt-4 h-8 w-full bg-primary/5 rounded flex items-end overflow-hidden">
             <div className="w-full h-full flex items-end gap-0.5 px-1">
              <div className="flex-1 bg-primary/40 h-[50%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[55%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[48%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[52%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary/40 h-[50%] rounded-t-sm"></div>
              <div className="flex-1 bg-primary h-[51%] rounded-t-sm"></div>
            </div>
          </div>
          <p className="mt-2 text-[10px] font-medium text-slate-400 flex items-center gap-1">
            <span className="material-symbols-outlined text-xs">horizontal_rule</span> -0.1%
          </p>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 flex items-center gap-4">
          <div className="size-12 rounded-lg overflow-hidden shrink-0">
             <img className="w-full h-full object-cover" data-alt="Cryptocurrency market news concept image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2m8igQ2gmgfgVZWVyMqZUsEWUlhOId5WZ4y0QwHiwSsTaz3WK_x-lfLRmP4YQ6tKd2jt2_enjXlllvbZtRxW0RESUFSzXGDLi7w03yxtOuHQrPXSlQEeqx7h9QyICOfFqUBgIS70v8T7iBFdZAGmU5wOmnw0NTPeInC8Uq1AwGtE4jrjZUAgSN-sWfxtNs2LPRzfmgdtS_6i1SztiwHS6mhAXRFky3oVgtWm3mywVQHPkE2I833d_tYhFFymIw6wM80xByNSCP00"/>
          </div>
          <div className="flex-1">
            <h5 className="text-xs font-bold text-primary uppercase">Trending News</h5>
            <p className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">Fed minutes suggest interest rate stability...</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">2 min ago • MarketWatch</p>
          </div>
          <span className="material-symbols-outlined text-slate-400">chevron_right</span>
        </div>
      </div>
    </div>
  );
}
