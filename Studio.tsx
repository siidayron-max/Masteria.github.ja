
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { geminiService } from '../services/geminiService';
import { VideoGenerationState } from '../types';

const LOADING_MESSAGES = [
  "Crafting cinematic frames...",
  "Applying AI textures and lighting...",
  "Rendering your unique vision...",
  "Synthesizing motion vectors...",
  "Polishing final pixels with Veo 3.1...",
  "Almost there, finalizing the masterpiece..."
];

const Studio: React.FC = () => {
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('A cinematic drone shot of a futuristic city with neon lights.');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [genState, setGenState] = useState<VideoGenerationState>({ status: 'idle' });
  const [hasApiKey, setHasApiKey] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);

  useEffect(() => {
    const checkKey = async () => {
      if (typeof window.aistudio?.hasSelectedApiKey === 'function') {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } else {
        setHasApiKey(true);
      }
    };
    checkKey();
  }, []);

  useEffect(() => {
    let interval: any;
    if (genState.status === 'loading') {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 8000);
    }
    return () => clearInterval(interval);
  }, [genState.status]);

  const handleSelectKey = async () => {
    if (typeof window.aistudio?.openSelectKey === 'function') {
      await window.aistudio.openSelectKey();
      // Assume success as per guidelines to avoid race condition
      setHasApiKey(true);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setGenState({ status: 'loading' });
    try {
      const url = await geminiService.generateVideo(prompt, aspectRatio);
      setGenState({ status: 'completed', videoUrl: url });
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasApiKey(false);
      }
      setGenState({ status: 'error', error: err.message || 'Generation failed' });
    }
  };

  return (
    <div className="bg-background-dark text-white overflow-hidden h-screen flex flex-col">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#282e39] bg-background-dark px-6 py-3 shrink-0">
        <div className="flex items-center gap-4">
          <button className="size-8 text-primary hover:scale-110 transition-transform" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-3xl">rocket_launch</span>
          </button>
          <h2 className="text-white text-lg font-bold leading-tight uppercase tracking-tighter">Master IA <span className="text-primary">Studio</span></h2>
        </div>
        
        <div className="flex items-center gap-6">
          {!hasApiKey && (
            <button 
              onClick={handleSelectKey}
              className="flex items-center gap-2 px-4 py-1.5 bg-yellow-500 text-black rounded-full text-xs font-black hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20"
            >
              <span className="material-symbols-outlined text-sm">key</span>
              UNLOCK VEO 3.1 (ACTIVATE KEY)
            </button>
          )}
          <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-primary text-white text-sm font-bold hover:bg-blue-600 transition-colors">
            <span className="material-symbols-outlined text-[18px] mr-2">ios_share</span> Export
          </button>
          <div className="size-9 rounded-full bg-cover bg-center border border-[#3b4354]" style={{backgroundImage: "url('https://picsum.photos/100/100?random=11')"}}></div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <div className="w-[420px] border-r border-[#282e39] flex flex-col bg-[#161b26] overflow-y-auto custom-scrollbar">
          <div className="flex-1 flex flex-col p-6 space-y-6">
            <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
               <h4 className="text-xs font-bold text-primary mb-2 flex items-center gap-2">
                 <span className="material-symbols-outlined text-sm">info</span> PRO TIP
               </h4>
               <p className="text-[11px] text-slate-300">Veo works best with descriptive prompts. Try including lighting, camera angle, and specific aesthetic styles.</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-white text-xs font-bold uppercase tracking-widest">Prompt</h3>
              <div className="flex flex-col border border-[#3b4354] bg-[#1c1f27] rounded-xl overflow-hidden focus-within:border-primary transition-all shadow-inner">
                <textarea 
                  className="w-full min-h-[160px] p-4 text-sm text-white bg-transparent border-0 focus:ring-0 placeholder:text-[#556077] resize-none" 
                  placeholder="Describe your scene..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  disabled={genState.status === 'loading'}
                />
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-white text-xs font-bold uppercase tracking-widest">Settings</h3>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => setAspectRatio('16:9')}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${aspectRatio === '16:9' ? 'bg-primary/20 border-primary shadow-[0_0_15px_rgba(19,91,236,0.2)]' : 'bg-[#282e39] border-transparent text-slate-500'}`}
                >
                  <span className="material-symbols-outlined text-2xl">rectangle</span>
                  <span className="text-[10px] font-bold">16:9 HD</span>
                </button>
                <button 
                  onClick={() => setAspectRatio('9:16')}
                  className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${aspectRatio === '9:16' ? 'bg-primary/20 border-primary shadow-[0_0_15px_rgba(19,91,236,0.2)]' : 'bg-[#282e39] border-transparent text-slate-500'}`}
                >
                  <span className="material-symbols-outlined text-2xl">stay_current_portrait</span>
                  <span className="text-[10px] font-bold">9:16 TIKTOK</span>
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-[#282e39] bg-[#111621]">
            <button 
              onClick={handleGenerate}
              disabled={genState.status === 'loading' || !hasApiKey}
              className={`w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20 group ${!hasApiKey ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {genState.status === 'loading' ? (
                <><span className="animate-spin material-symbols-outlined">progress_activity</span> Processing...</>
              ) : (
                <>
                  <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">movie_creation</span> 
                  Generate Video
                </>
              )}
            </button>
            {!hasApiKey && <p className="text-[10px] text-yellow-500 text-center mt-3 font-medium">Select a paid API key to enable video generation.</p>}
          </div>
        </div>

        <div className="flex-1 bg-[#0a0c10] flex flex-col items-center justify-center p-12 relative chart-grid">
          {genState.status === 'loading' && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background-dark/95 backdrop-blur-md">
               <div className="relative mb-10">
                 <div className="w-32 h-32 border-4 border-primary/10 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-primary animate-pulse">movie</span>
                 </div>
               </div>
               <div className="text-center space-y-3 px-10 max-w-md">
                  <h2 className="text-2xl font-black tracking-tight text-white">{LOADING_MESSAGES[loadingMsgIdx]}</h2>
                  <p className="text-slate-500 text-sm">Veo is generating high-fidelity motion. This typically takes 30-60 seconds.</p>
               </div>
            </div>
          )}

          <div className="w-full max-w-5xl h-full flex flex-col">
            <div className="mb-6 flex justify-between items-end">
               <div>
                 <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Project</span>
                 <h1 className="text-xl font-bold truncate max-w-md">{prompt}</h1>
               </div>
               {genState.status === 'completed' && (
                 <div className="flex gap-2">
                    <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"><span className="material-symbols-outlined text-sm">download</span></button>
                    <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700"><span className="material-symbols-outlined text-sm">share</span></button>
                 </div>
               )}
            </div>

            <div className={`flex-1 w-full mx-auto bg-[#1c1f27] rounded-3xl overflow-hidden shadow-2xl relative border border-white/5 flex items-center justify-center ${aspectRatio === '9:16' ? 'max-w-[360px]' : ''}`}>
              {genState.videoUrl ? (
                <video 
                  src={genState.videoUrl} 
                  controls 
                  autoPlay 
                  loop 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center group">
                   <div className="size-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-4xl text-slate-600">play_circle</span>
                   </div>
                   <p className="text-slate-500 font-medium">Ready to visualize. Enter a prompt and click generate.</p>
                </div>
              )}
            </div>
            {genState.error && (
               <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3">
                 <span className="material-symbols-outlined text-red-500">error</span>
                 <p className="text-red-500 text-sm font-bold">{genState.error}</p>
                 {genState.error.includes("entity was not found") && (
                   <button onClick={handleSelectKey} className="ml-auto underline text-red-500 text-xs font-bold">Update Key</button>
                 )}
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Studio;
