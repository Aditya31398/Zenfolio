import React from 'react';

export default function Sentiment() {
  return (
    <div className="flex-1 max-w-[1600px] mx-auto w-full px-6 py-8 lg:px-20 lg:py-12 space-y-8">
      <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Portfolio Sentiment</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Real-time emotional resonance across your creative ecosystem.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-3 bg-white dark:bg-slate-800 rounded-xl font-bold text-sm shadow-sm border border-primary/10 hover:border-primary/30 transition-all">Download PDF</button>
          <button className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">New Campaign</button>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center border border-primary/10">
          <div className="relative size-64 flex items-center justify-center">
            <div className="size-full rounded-full opacity-20" style={{background: "conic-gradient(from 180deg at 50% 50%, #3988ef 0deg, #3988ef 280deg, #e2e8f0 280deg, #e2e8f0 360deg)"}}></div>
            <div className="absolute inset-4 rounded-full bg-white dark:bg-background-dark shadow-inner flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-primary">88%</span>
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Positive</span>
            </div>
          </div>
          <div className="flex-1 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Overall Resonance</h3>
              <p className="text-slate-500 mt-1">Your portfolio is performing 12% better than the industry average this month.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                <p className="text-xs font-bold text-green-600 uppercase">Joy</p>
                <p className="text-2xl font-black text-green-700">92%</p>
              </div>
              <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                <p className="text-xs font-bold text-blue-600 uppercase">Trust</p>
                <p className="text-2xl font-black text-blue-700">84%</p>
              </div>
              <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
                <p className="text-xs font-bold text-purple-600 uppercase">Awe</p>
                <p className="text-2xl font-black text-purple-700">76%</p>
              </div>
              <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/10">
                <p className="text-xs font-bold text-orange-600 uppercase">Calm</p>
                <p className="text-2xl font-black text-orange-700">94%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md rounded-xl p-8 flex flex-col justify-between border border-primary/10">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Weekly Trend</h3>
            <p className="text-slate-500 text-sm">Engagement growth over last 7 days</p>
          </div>
          <div className="flex items-end justify-between h-32 gap-2 px-2">
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "40%"}}></div>
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "60%"}}></div>
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "35%"}}></div>
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "85%"}}></div>
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "55%"}}></div>
            <div className="w-full bg-primary rounded-t-lg" style={{height: "100%"}}></div>
            <div className="w-full bg-primary/20 rounded-t-lg" style={{height: "70%"}}></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-primary bg-white dark:bg-slate-800 p-2 rounded-lg">insights</span>
            <h5 className="font-bold text-slate-900 dark:text-white">Predictive Peak</h5>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Our AI predicts a 15% increase in engagement for your "Minimalist Nature" series over the next weekend based on current sentiment trends.</p>
        </div>
        <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-primary bg-white dark:bg-slate-800 p-2 rounded-lg">forum</span>
            <h5 className="font-bold text-slate-900 dark:text-white">Recent Feedback</h5>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">"The lighting in the Golden Hour series feels incredibly authentic and evokes a sense of nostalgia." — <span className="italic">Expert Panel</span></p>
        </div>
        <div className="p-6 rounded-xl bg-primary/5 border border-primary/10">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-primary bg-white dark:bg-slate-800 p-2 rounded-lg">bolt</span>
            <h5 className="font-bold text-slate-900 dark:text-white">Quick Optimization</h5>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">Adjust the contrast on your "Neon Nights" thumbnails to increase click-through resonance by an estimated 8%.</p>
        </div>
      </section>
    </div>
  );
}
