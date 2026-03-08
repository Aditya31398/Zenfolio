import React from 'react';

export default function Settings() {
  return (
    <div className="flex-1 flex justify-center py-8 px-10">
      <div className="flex flex-row max-w-[1200px] flex-1 gap-10">
        <aside className="w-64 flex flex-col gap-6 shrink-0">
          <div className="flex flex-col gap-1">
            <h1 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-normal px-3">Settings</h1>
            <p className="text-slate-500 dark:text-slate-400 text-xs px-3 mb-4">Manage your account and preferences</p>
            <nav className="flex flex-col gap-1">
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary">
                <span className="material-symbols-outlined text-[22px]">person</span>
                <span className="text-sm font-semibold">Account Info</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined text-[22px]">language</span>
                <span className="text-sm font-medium">Website Settings</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined text-[22px]">lock</span>
                <span className="text-sm font-medium">Privacy &amp; Security</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined text-[22px]">payments</span>
                <span className="text-sm font-medium">Billing</span>
              </a>
              <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                <span className="material-symbols-outlined text-[22px]">tune</span>
                <span className="text-sm font-medium">Preferences</span>
              </a>
            </nav>
          </div>
          <div className="mt-auto p-4 bg-primary/5 rounded-xl border border-primary/10">
            <p className="text-xs font-bold text-primary uppercase tracking-wider mb-2">Pro Plan</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Your next billing date is Oct 12, 2024</p>
            <button className="w-full py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold hover:shadow-sm transition-all">Manage Subscription</button>
          </div>
        </aside>

        <div className="flex-1 flex flex-col gap-8 max-w-[800px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-slate-900 dark:text-slate-100 text-3xl font-extrabold tracking-tight">Account Information</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Update your personal details and public profile information.</p>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-bold hover:bg-slate-200 transition-colors">Cancel</button>
              <button className="px-6 py-2.5 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all">Save Changes</button>
            </div>
          </div>

          <section className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">account_circle</span>
              Public Profile
            </h3>
            <div className="flex items-center gap-8 mb-8">
              <div className="relative group">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-32 ring-4 ring-slate-50 dark:ring-slate-800" data-alt="Professional photographer headshot profile" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAvbdeCbqQZysZCw0DetHnnPxH5jVmDw97_NQZeZDOmtdP90JNAwmwt9qQPXoI10PMIt6b0v9ULCp36EAlcAGdCULvKtzbgmU6Ora4TDjyM9ws58gRBCNvFtE0PhmWmxzU7x4dfDL0CUrg76e87rgbRhaIlKcFf7TOXOAk8TSmnd5OaHY3_U_oJ1fOvfj7hnVybFEp7q53AwdF-O-ONUsWLGfNmbPBaClkvA8XG0SO8y1bP5wnBCwaPtJANckuNqg_ddGs4QXKaQBk')"}}></div>
                <button className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 border-4 border-white dark:border-slate-900 shadow-md">
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
              </div>
              <div className="flex flex-col">
                <p className="text-slate-900 dark:text-slate-100 text-2xl font-bold">Alex Rivera</p>
                <p className="text-slate-500 dark:text-slate-400 text-base">Professional Landscape Photographer</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary transition-all" type="text" defaultValue="Alex Rivera"/>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                <input className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary transition-all" type="email" defaultValue="alex.rivera@example.com"/>
              </div>
              <div className="flex flex-col gap-2 md:col-span-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Bio</label>
                <textarea className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:ring-primary focus:border-primary transition-all" rows="3" defaultValue="Specializing in high-altitude landscape photography and cinematic natural lighting captures. Available for commissions worldwide."></textarea>
              </div>
            </div>
          </section>

          <section className="bg-red-50/30 dark:bg-red-900/10 rounded-2xl p-8 border border-red-100 dark:border-red-900/30">
            <h3 className="text-red-600 dark:text-red-400 text-lg font-bold mb-2">Delete Account</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">Once you delete your account, there is no going back. All your portfolio data and photos will be permanently removed.</p>
            <button className="px-6 py-2.5 bg-white dark:bg-slate-900 text-red-600 border border-red-200 dark:border-red-900/50 rounded-full text-sm font-bold hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">Deactivate my account</button>
          </section>
        </div>
      </div>
    </div>
  );
}
