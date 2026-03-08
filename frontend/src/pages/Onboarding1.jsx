import React from 'react';

export default function Onboarding1() {
  return (
    <div className="flex flex-col flex-1 px-6 pb-32 max-w-md mx-auto w-full">
      <div className="pt-8 pb-6">
        <h1 className="text-slate-900 dark:text-slate-100 tracking-tight text-[36px] font-bold leading-[1.1]">
          What's in your portfolio?
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-base">Select at least 3 assets to customize your investment feed.</p>
      </div>

      <div className="py-4">
        <label className="flex flex-col w-full">
          <div className="flex w-full items-center rounded-full bg-slate-100 dark:bg-slate-800 border-none px-5 py-3 gap-3 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
            <span className="material-symbols-outlined text-slate-400">search</span>
            <input className="w-full bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 text-base font-medium" placeholder="Search assets (e.g. BTC, AAPL, Gold)"/>
          </div>
        </label>
      </div>

      <div className="mt-4">
        <h3 className="text-slate-900 dark:text-slate-100 text-sm font-bold uppercase tracking-wider mb-4">Popular Assets</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col items-center justify-center p-4 bg-sage/10 border-2 border-sage rounded-xl gap-2 cursor-pointer relative group">
            <div className="absolute top-2 right-2 text-sage">
              <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">currency_bitcoin</span>
            </div>
            <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Bitcoin</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">BTC</p>
          </div>
          <div className="flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent hover:border-slate-200 dark:hover:border-slate-700 rounded-xl gap-2 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-slate-900 dark:text-slate-100">currency_bitcoin</span>
            </div>
            <p className="text-slate-900 dark:text-slate-100 text-sm font-bold">Ethereum</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs">ETH</p>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md p-6 bg-gradient-to-t from-white dark:from-background-dark via-white/80 dark:via-background-dark/80 to-transparent">
        <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-full shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group">
          Build My Feed
          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
