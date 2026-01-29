
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { geminiService } from '../services/geminiService';
import { AnalysisResult } from '../types';

const Intelligence: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await geminiService.searchIntelligence(query);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background-dark">
      <Sidebar activePage="intelligence" />
      <main className="flex-1 flex flex-col overflow-hidden text-white">
        <header className="flex items-center justify-between px-8 py-4 border-b border-[#282e39] bg-background-dark/50 backdrop-blur-md z-10">
          <h2 className="text-xl font-bold tracking-tight">Intelligence Hub</h2>
          <div className="flex-1 max-w-xl px-12">
            <div className="relative group">
              <span className="material-symbols-outlined absolute inset-y-0 left-0 pl-3 flex items-center text-[#9da6b9]">search</span>
              <input 
                className="block w-full pl-10 pr-3 py-2 bg-[#282e39]/50 border-none rounded-lg text-white text-sm focus:ring-1 focus:ring-primary" 
                placeholder="Analyze a specific niche (e.g. AI SaaS trends)..." 
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button 
               onClick={handleSearch}
               disabled={loading}
               className="bg-primary hover:bg-blue-600 px-6 py-2 rounded-lg text-sm font-bold disabled:opacity-50"
             >
               {loading ? 'Analyzing...' : 'Analyze'}
             </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8 scroll-smooth custom-scrollbar">
          {!result && !loading && (
             <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                <span className="material-symbols-outlined text-6xl mb-4">analytics</span>
                <p>Enter a niche or topic to get up-to-date AI intelligence grounded in Google Search.</p>
             </div>
          )}

          {loading && (
             <div className="space-y-6">
                <div className="h-4 w-3/4 bg-slate-800 rounded animate-pulse"></div>
                <div className="h-32 w-full bg-slate-800 rounded animate-pulse"></div>
                <div className="h-4 w-1/2 bg-slate-800 rounded animate-pulse"></div>
             </div>
          )}

          {result && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 space-y-6">
                 <div className="bg-[#161b22] border border-[#282e39] rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-4 text-primary flex items-center gap-2">
                       <span className="material-symbols-outlined">explore</span>
                       Deep Insight
                    </h3>
                    <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed">
                       {result.text.split('\n').map((line, i) => (
                         <p key={i} className="mb-4">{line}</p>
                       ))}
                    </div>
                 </div>

                 <div className="bg-[#161b22] border border-[#282e39] rounded-xl p-6">
                    <h3 className="font-bold text-base mb-4">Source Grounds</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                       {result.links.map((link: any, i) => (
                         <a 
                           key={i} 
                           href={link.web?.uri} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="flex items-center gap-3 p-3 bg-[#282e39]/50 rounded-lg hover:bg-primary/20 border border-transparent hover:border-primary/40 transition-all group"
                         >
                            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">language</span>
                            <div className="overflow-hidden">
                               <p className="text-xs font-bold truncate">{link.web?.title || 'External Resource'}</p>
                               <p className="text-[10px] text-slate-500 truncate">{link.web?.uri}</p>
                            </div>
                         </a>
                       ))}
                    </div>
                 </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                 <div className="bg-[#161b22] border border-[#282e39] rounded-xl p-6">
                    <h3 className="font-bold text-base mb-8">Niche Trend Radar</h3>
                    <div className="flex items-center justify-center min-h-[250px] relative">
                        <svg className="w-full h-full max-w-[200px]" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#282e39" strokeWidth="0.5"></circle>
                            <circle cx="50" cy="50" r="30" fill="none" stroke="#282e39" strokeWidth="0.5"></circle>
                            <polygon fill="rgba(19, 91, 236, 0.2)" stroke="#135bec" strokeWidth="1.5" points="50,15 85,40 70,75 30,75 15,40"></polygon>
                        </svg>
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-bold uppercase text-slate-500">Reach</div>
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[8px] font-bold uppercase text-slate-500">Engagement</div>
                    </div>
                    <div className="mt-8 space-y-3">
                        <div className="flex justify-between p-2 rounded-lg bg-[#282e39]/30 border border-transparent hover:border-primary/30">
                            <span className="text-xs font-medium">Growth Index</span>
                            <span className="text-[10px] text-[#22c55e] font-bold">+24% High Performance</span>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Intelligence;
