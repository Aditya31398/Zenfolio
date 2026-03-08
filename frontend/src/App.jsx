import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import MarketPulse from './pages/MarketPulse';
import Sentiment from './pages/Sentiment';
import CompanyDetail from './pages/CompanyDetail';
import Onboarding1 from './pages/Onboarding1';
import Settings from './pages/Settings';
import Discover from './pages/Discover';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-3">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link to="/" className="flex items-center gap-3 text-primary">
                <div className="size-8 bg-primary rounded flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">stacked_line_chart</span>
                </div>
                <h2 className="text-slate-900 dark:text-white text-xl font-extrabold tracking-tight">Zenfolio</h2>
              </Link>
              <div className="hidden md:flex items-center gap-6">
                <Link to="/" className="text-primary text-sm font-semibold border-b-2 border-primary pb-1">Dashboard</Link>
                <Link to="/pulse" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">Pulse</Link>
                <Link to="/sentiment" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">Sentiment</Link>
                <Link to="/company" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">Company</Link>
                <Link to="/settings" className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">Settings</Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <label className="relative hidden lg:block group">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 group-focus-within:text-primary transition-colors">
                  <span className="material-symbols-outlined text-xl">search</span>
                </span>
                <input className="w-64 bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary transition-all placeholder:text-slate-400" placeholder="Search markets..." type="text"/>
              </label>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pulse" element={<MarketPulse />} />
            <Route path="/sentiment" element={<Sentiment />} />
            <Route path="/company" element={<CompanyDetail />} />
            <Route path="/onboarding1" element={<Onboarding1 />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/discover" element={<Discover />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
