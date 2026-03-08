import React, { useState, useEffect } from 'react';

export default function CompanyDetail() {
  const [asset, setAsset] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/assets')
      .then(res => res.json())
      .then(data => {
        const found = data.find(a => a.ticker === 'ZNF');
        if (found) setAsset(found);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="flex-1 flex px-10 py-8 gap-8 max-w-[1440px] mx-auto w-full">
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <a href="#" className="hover:text-primary">Equities</a>
            <span className="material-symbols-outlined text-xs">chevron_right</span>
            <span className="text-slate-600 dark:text-slate-200">{asset ? asset.name : 'Loading...'}</span>
          </nav>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                {asset ? asset.name : 'Loading...'} <span className="text-slate-400 font-medium text-xl">({asset ? asset.ticker : '...'})</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400">Leading provider of {asset ? asset.type : '...'} Solutions &amp; AI-driven Asset Management</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-bold hover:bg-slate-50 transition-colors">
                <span className="material-symbols-outlined text-sm">bookmark</span>
                Watchlist
              </button>
            </div>
          </div>
        </div>

        {asset && (
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Price</span>
                <span className="material-symbols-outlined text-primary text-xl">account_balance</span>
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">${asset.price.toLocaleString()}</p>
              <p className={`${asset.changePercent >= 0 ? 'text-emerald-500' : 'text-rose-500'} text-sm font-bold flex items-center gap-1 mt-1`}>
                <span className="material-symbols-outlined text-sm">
                  {asset.changePercent >= 0 ? 'trending_up' : 'trending_down'}
                </span>
                {asset.changePercent > 0 ? '+' : ''}{asset.changePercent}%
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-start mb-2">
                <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Sentiment</span>
                <span className="material-symbols-outlined text-primary text-xl">analytics</span>
              </div>
              <p className="text-2xl font-black text-slate-900 dark:text-white">{asset.sentiment}</p>
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">Social Sentiment Timeline</h2>
              <p className="text-slate-500 text-sm">Market mood analysis over the last 7 days</p>
            </div>
          </div>
          <div className="flex items-end justify-between h-48 gap-4 px-2">
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl relative group-hover:bg-primary/40 transition-colors" style={{height: "60%"}}>
              </div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">Mon</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-colors" style={{height: "45%"}}></div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">Tue</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-colors" style={{height: "75%"}}></div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter text-primary">Wed</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary rounded-t-xl shadow-lg shadow-primary/20" style={{height: "90%"}}></div>
              <span className="mt-4 text-xs font-black text-primary uppercase tracking-tighter">Today</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-colors" style={{height: "65%"}}></div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">Fri</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-colors" style={{height: "40%"}}></div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">Sat</span>
            </div>
            <div className="flex-1 flex flex-col items-center group">
              <div className="w-full bg-primary/20 rounded-t-xl group-hover:bg-primary/40 transition-colors" style={{height: "55%"}}></div>
              <span className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-tighter">Sun</span>
            </div>
          </div>
        </div>
      </div>

      <aside className="w-80 flex flex-col shrink-0 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6 text-slate-900 dark:text-white">Profile Detail</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold uppercase">Revenue TTM</span>
                <span className="text-lg font-bold text-slate-800 dark:text-slate-200">$840.2M</span>
              </div>
              <span className="text-emerald-500 text-xs font-bold">+12% YoY</span>
            </div>
            <div className="flex justify-between items-end border-b border-slate-100 dark:border-slate-700 pb-3">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold uppercase">Net Margin</span>
                <span className="text-lg font-bold text-slate-800 dark:text-slate-200">18.4%</span>
              </div>
              <span className="text-emerald-500 text-xs font-bold">+2.1%</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
