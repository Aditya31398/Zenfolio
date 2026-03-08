import React, { useState, useEffect } from 'react';

export default function MarketPulse() {
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/assets')
      .then(res => res.json())
      .then(data => setAssets(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row gap-8 p-6 lg:p-8">
      <div className="flex-1 space-y-8 order-1 lg:order-2">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">The Pulse</h1>
          <p className="text-slate-500 dark:text-slate-400">Clarity &amp; Calm Overview. Good morning, Alex.</p>
        </div>

        <div className="group relative overflow-hidden rounded-xl bg-slate-900 aspect-[16/7] shadow-lg">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Modern high-tech trading floor background" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEkRxndYBoHK0R-B08shJHTDkpgD8Vfg_PKOzzn6Uvy8Rcp2CHzO1rYwEKGls4SEUMgkga3fKIowJOvCrIfbt_9sxVwJOWaS-FAzyKAbF76AReO9XK0PetmRGC-b_VZvZau6vd7zncdxxcXsH27rEk9snWZV507m46JWU0lGr3_ldFR7SlBMi02y2R88LDFuFaYonKJosVgcs9o-PqOwbYfAjQ-Ag-7zJcvV1xnw2WC3CJfXVzFs-g4o9eaGNc2Ri9ltNM1qXhzsw')"}}>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white max-w-2xl">
            <span className="px-3 py-1 bg-primary text-[10px] font-black uppercase tracking-widest rounded-full mb-4 inline-block">Analysis</span>
            <h2 className="text-3xl font-bold leading-tight mb-3">Why AI is transforming the landscape of modern investment strategies</h2>
            <p className="text-slate-300 text-sm line-clamp-2 mb-4">Explore how machine learning models are providing clarity in volatile markets and what it means for long-term retail investors.</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">schedule</span>
                <span className="text-xs">4 min read</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">person</span>
                <span className="text-xs">Sarah Jenkins</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-48 bg-cover bg-center" data-alt="Dynamic business growth bar chart" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC0fh9wniKWrzVX0jl2mWhwd6w4pFhfJbIWATJ0S6NRHuYHgoMpyAZ4sG8CBrMzYOaT1LSVnXy064i43nXo3u3w_mPGJueS5TYQV5HXc8QFJSCfANs9xAuaJ730T7KPcXi9QodvunZl1baMomNuvabR7zaqG-GzgaY4agb_pEYJybgoecPn0v88kAaERwbyWjyOQfs_mCYc3E464nPLu0R7SS2uGFkdoo3eYN-HDvSo3IST7tC5lEETKAuQR7RNtO-Bh4Wbv9092Tw')"}}>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-primary">Global Economy</span>
                <span className="text-[10px] text-slate-400">2h ago</span>
              </div>
              <h3 className="font-bold text-lg mb-2 leading-snug">Interest rates projected to hold steady through Q2</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">The Federal Reserve hints at a cautious approach as inflation numbers align with initial projections.</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="w-full lg:w-80 flex flex-col gap-8 order-2 lg:order-1">
        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Market Pulse</h3>
            <span className="text-[10px] font-bold px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded uppercase tracking-wider">Open</span>
          </div>
          <div className="space-y-6">
            {assets.slice(0, 2).map((asset) => (
               <div key={asset.id} className="group border-t border-slate-100 dark:border-slate-800 pt-6 first:border-0 first:pt-0">
                 <div className="flex justify-between items-end mb-2">
                   <div>
                     <p className="text-xs font-semibold text-slate-500 uppercase">{asset.name}</p>
                     <p className="text-2xl font-black tabular-nums">${asset.price.toLocaleString()}</p>
                   </div>
                   <div className="text-right">
                     <p className={`${asset.changePercent >= 0 ? 'text-green-600' : 'text-red-500'} font-bold text-sm`}>
                       {asset.changePercent > 0 ? '+' : ''}{asset.changePercent}%
                     </p>
                     <p className="text-[10px] text-slate-400">Last 24h</p>
                   </div>
                 </div>
                 <div className="h-12 w-full overflow-hidden">
                   <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 30">
                     <path d={asset.changePercent > 0 ? "M0,25 C10,20 20,28 30,15 C40,5 50,18 60,10 C70,2 80,12 100,5" : "M0,5 C10,12 20,2 30,10 C40,18 50,5 60,15 C70,28 80,20 100,25"} fill="none" stroke={asset.changePercent >= 0 ? "#3988ef" : "#f08080"} strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
                     <path d={asset.changePercent > 0 ? "M0,25 C10,20 20,28 30,15 C40,5 50,18 60,10 C70,2 80,12 100,5 L100,30 L0,30 Z" : "M0,5 C10,12 20,2 30,10 C40,18 50,5 60,15 C70,28 80,20 100,25 L100,30 L0,30 Z"} fill="url(#grad1)" opacity="0.1"></path>
                   </svg>
                 </div>
               </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
          <h3 className="text-lg font-bold mb-4">Trending Now</h3>
          <div className="space-y-4">
            {assets.slice(4).map(asset => (
              <div key={asset.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-primary">{asset.ticker}</div>
                  <div>
                    <p className="text-sm font-bold">{asset.name}</p>
                    <p className="text-[10px] text-slate-500">{asset.type} • ${asset.price}</p>
                  </div>
                </div>
                <span className={`${asset.changePercent >= 0 ? 'text-green-500' : 'text-red-500'} font-semibold text-xs`}>
                  {asset.changePercent > 0 ? '+' : ''}{asset.changePercent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
