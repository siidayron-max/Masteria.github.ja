
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { geminiService } from '../services/geminiService';
import { DIYPackageState } from '../types';

const DIY: React.FC = () => {
  const [state, setState] = useState<DIYPackageState>({
    step: 1,
    topic: '',
    script: '',
    imagePrompt: '',
    thumbnailUrl: '',
    loading: false,
    error: null,
  });

  const nextStep = () => setState(prev => ({ ...prev, step: prev.step + 1 }));
  const prevStep = () => setState(prev => ({ ...prev, step: Math.max(1, prev.step - 1) }));

  const generateScript = async () => {
    if (!state.topic) return;
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const script = await geminiService.completeText(
        `Write a short, engaging 30-second video script for a TikTok/Reels video about: ${state.topic}. Focus on a high-energy hook and clear call to action.`,
        "You are an expert social media scriptwriter known for high retention content."
      );
      setState(prev => ({ ...prev, script, step: 2, loading: false }));
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate script.' }));
    }
  };

  const generateThumbnailPrompt = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const prompt = await geminiService.completeText(
        `Based on this script, generate a highly detailed and cinematic image prompt for a video thumbnail: ${state.script}. Focus on visual hierarchy and eye-catching elements. Return ONLY the prompt text.`,
        "You are a professional prompt engineer for AI image generators."
      );
      setState(prev => ({ ...prev, imagePrompt: prompt, step: 3, loading: false }));
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate image prompt.' }));
    }
  };

  const generateThumbnail = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const url = await geminiService.generateImage(state.imagePrompt);
      setState(prev => ({ ...prev, thumbnailUrl: url, step: 4, loading: false }));
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate thumbnail image.' }));
    }
  };

  const reset = () => setState({
    step: 1,
    topic: '',
    script: '',
    imagePrompt: '',
    thumbnailUrl: '',
    loading: false,
    error: null,
  });

  return (
    <div className="flex h-screen overflow-hidden bg-background-dark">
      <Sidebar activePage="diy" />
      <main className="flex-1 overflow-y-auto bg-background-dark custom-scrollbar chart-grid">
        <Header title="DIY Toolkit" />
        
        <div className="p-8 max-w-4xl mx-auto space-y-12 pb-24">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Creator <span className="text-primary text-glow">Wizard</span></h2>
            <p className="text-slate-500 font-medium">Step-by-step content package generation grounded in high-level AI logic.</p>
          </div>

          {/* Stepper */}
          <div className="flex items-center justify-between max-w-2xl mx-auto relative px-4">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-800 -z-10 -translate-y-1/2"></div>
            {[1, 2, 3, 4].map(s => (
              <div 
                key={s} 
                className={`size-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  state.step >= s ? 'bg-primary text-white shadow-[0_0_15px_#135bec]' : 'bg-slate-900 text-slate-600 border border-slate-800'
                }`}
              >
                {s}
              </div>
            ))}
          </div>

          <div className="bg-[#161b26] border border-white/5 rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden group">
            {state.loading && (
              <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-md flex flex-col items-center justify-center z-50">
                <div className="size-16 relative mb-6">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-primary font-bold animate-pulse uppercase tracking-widest text-xs">Gemini is brainstorming...</p>
              </div>
            )}

            {/* Step 1: Topic */}
            {state.step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">Step 1: Your Idea</h3>
                  <p className="text-slate-500 text-sm">What is your video about? Be as specific as you want.</p>
                </div>
                <div className="bg-[#1c1f27] border border-slate-800 rounded-2xl p-6 focus-within:border-primary transition-all">
                  <textarea 
                    className="w-full bg-transparent border-0 text-white placeholder:text-slate-700 focus:ring-0 text-lg resize-none h-32"
                    placeholder="e.g. A review of the new spatial computing headset from a developer perspective..."
                    value={state.topic}
                    onChange={e => setState(prev => ({ ...prev, topic: e.target.value }))}
                  />
                </div>
                <button 
                  onClick={generateScript}
                  disabled={!state.topic}
                  className="w-full py-5 bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
                >
                  Generate Professional Script
                </button>
              </div>
            )}

            {/* Step 2: Script */}
            {state.step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">Step 2: The Script</h3>
                  <p className="text-slate-500 text-sm">Review and refine the AI-generated script for your video.</p>
                </div>
                <div className="bg-[#1c1f27] border border-slate-800 rounded-2xl p-6">
                  <textarea 
                    className="w-full bg-transparent border-0 text-white text-sm leading-relaxed h-64 focus:ring-0 resize-none custom-scrollbar"
                    value={state.script}
                    onChange={e => setState(prev => ({ ...prev, script: e.target.value }))}
                  />
                </div>
                <div className="flex gap-4">
                  <button onClick={prevStep} className="flex-1 py-4 bg-slate-800 text-white font-bold rounded-2xl">Back</button>
                  <button onClick={generateThumbnailPrompt} className="flex-[2] py-4 bg-primary text-white font-black uppercase rounded-2xl shadow-xl shadow-primary/20">Next: Design Visuals</button>
                </div>
              </div>
            )}

            {/* Step 3: Visual Concept */}
            {state.step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">Step 3: Visual Concept</h3>
                  <p className="text-slate-500 text-sm">We've designed a thumbnail concept based on your script.</p>
                </div>
                <div className="bg-[#1c1f27] border border-slate-800 rounded-2xl p-6">
                  <p className="text-slate-400 text-sm italic">"{state.imagePrompt}"</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={prevStep} className="flex-1 py-4 bg-slate-800 text-white font-bold rounded-2xl">Back</button>
                  <button onClick={generateThumbnail} className="flex-[2] py-4 bg-primary text-white font-black uppercase rounded-2xl shadow-xl shadow-primary/20">Generate Thumbnail Image</button>
                </div>
              </div>
            )}

            {/* Step 4: Result */}
            {state.step === 4 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-white uppercase tracking-tight">Final Package</h3>
                  <p className="text-slate-500 text-sm">Your content package is ready for production.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Master Thumbnail</p>
                    <div className="aspect-video rounded-2xl overflow-hidden border border-white/5 shadow-2xl shadow-primary/10">
                      <img src={state.thumbnailUrl} className="w-full h-full object-cover" alt="Thumbnail" />
                    </div>
                    <button className="w-full py-3 bg-[#1c1f27] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-all border border-white/5">
                      <span className="material-symbols-outlined text-sm">download</span> Download Image
                    </button>
                  </div>
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Production Script</p>
                    <div className="bg-[#1c1f27] p-6 rounded-2xl border border-white/5 text-xs text-slate-300 h-[240px] overflow-y-auto custom-scrollbar leading-loose">
                      {state.script.split('\n').map((line, i) => <p key={i} className="mb-2">{line}</p>)}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={reset} className="flex-1 py-4 bg-slate-800 text-white font-bold rounded-2xl">Start New Package</button>
                  <button className="flex-[2] py-4 bg-primary text-white font-black uppercase rounded-2xl shadow-xl shadow-primary/20">Save to My Projects</button>
                </div>
              </div>
            )}

            {state.error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-500 text-sm">
                <span className="material-symbols-outlined">error</span>
                {state.error}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-[#161b26] p-6 rounded-3xl border border-white/5 text-center space-y-3">
                <span className="material-symbols-outlined text-primary text-3xl">psychology</span>
                <h4 className="text-white font-bold text-sm">Semantic Planning</h4>
                <p className="text-slate-500 text-[10px]">Gemini 3 Pro analyzes context to ensure your script is viral-ready.</p>
             </div>
             <div className="bg-[#161b26] p-6 rounded-3xl border border-white/5 text-center space-y-3">
                <span className="material-symbols-outlined text-primary text-3xl">image_search</span>
                <h4 className="text-white font-bold text-sm">Visual Grounding</h4>
                <p className="text-slate-500 text-[10px]">Thumbnails generated with Flash 2.5 follow strict marketing aesthetics.</p>
             </div>
             <div className="bg-[#161b26] p-6 rounded-3xl border border-white/5 text-center space-y-3">
                <span className="material-symbols-outlined text-primary text-3xl">verified</span>
                <h4 className="text-white font-bold text-sm">Production Quality</h4>
                <p className="text-slate-500 text-[10px]">All outputs are optimized for professional high-retention editing.</p>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DIY;
