
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { geminiService } from '../services/geminiService';
import { ImageEditState } from '../types';

const Lab: React.FC = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [promptText, setPromptText] = useState('');
  const [editState, setEditState] = useState<ImageEditState>({ status: 'idle' });
  const [activeTab, setActiveTab] = useState<'editor' | 'analyze'>('editor');
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSelectedImage(event.target?.result as string);
        setEditState({ status: 'idle' });
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcess = async () => {
    if (!selectedImage || !promptText.trim()) return;
    setEditState({ status: 'loading' });
    setAnalysisResult(null);
    
    try {
      if (activeTab === 'editor') {
        const editedUrl = await geminiService.editImage(selectedImage, promptText);
        setEditState({ status: 'completed', imageUrl: editedUrl });
      } else {
        const text = await geminiService.analyzeImage(selectedImage, promptText);
        setAnalysisResult(text);
        setEditState({ status: 'completed' });
      }
    } catch (err: any) {
      console.error(err);
      setEditState({ status: 'error', error: err.message || 'Processing failed' });
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-dark text-white">
      <header className="flex items-center justify-between border-b border-[#282e39] px-6 py-4 bg-background-dark z-50">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => navigate('/')}>
          <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">science</span>
          </div>
          <div>
            <h2 className="text-white text-lg font-bold leading-tight uppercase tracking-tight">Creative <span className="text-primary">Lab</span></h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Powered by Gemini 2.5</p>
          </div>
        </div>
        
        <div className="flex bg-[#161b26] p-1 rounded-xl border border-white/5">
          <button 
            onClick={() => { setActiveTab('editor'); setAnalysisResult(null); }}
            className={`px-6 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'editor' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
          >
            Magic Editor
          </button>
          <button 
            onClick={() => { setActiveTab('analyze'); setAnalysisResult(null); }}
            className={`px-6 py-1.5 rounded-lg text-xs font-bold transition-all ${activeTab === 'analyze' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
          >
            AI Vision
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="size-9 rounded-full bg-cover bg-center border border-white/10" style={{backgroundImage: "url('https://picsum.photos/100/100?random=24')"}}></div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        <aside className="w-80 flex flex-col border-r border-[#282e39] bg-[#111621] overflow-y-auto custom-scrollbar">
          <div className="p-6 space-y-8">
            <section>
              <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4">Input Asset</h3>
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                accept="image/*"
                onChange={handleFileChange}
              />
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full group relative aspect-video flex flex-col items-center justify-center gap-2 bg-[#1c1f27] rounded-xl border-2 border-dashed border-slate-800 hover:border-primary transition-all overflow-hidden"
              >
                {selectedImage ? (
                  <>
                    <img src={selectedImage} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-20 transition-opacity" />
                    <span className="material-symbols-outlined text-white relative z-10">sync</span>
                    <span className="text-[10px] font-bold text-white relative z-10">Replace Image</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-slate-600 text-3xl">add_photo_alternate</span>
                    <span className="text-[10px] font-bold text-slate-500">Click to Upload</span>
                  </>
                )}
              </button>
            </section>
            
            <section className="space-y-4">
              <h3 className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                {activeTab === 'editor' ? 'Magic Prompt' : 'Ask Gemini Vision'}
              </h3>
              <div className="bg-[#1c1f27] border border-slate-800 rounded-xl p-4 focus-within:border-primary transition-colors">
                <textarea 
                   className="w-full bg-transparent border-0 p-0 text-sm text-white focus:ring-0 placeholder:text-slate-600 resize-none min-h-[120px]"
                   placeholder={activeTab === 'editor' ? "e.g. Add cinematic lighting and futuristic elements..." : "e.g. Describe this image's mood and composition..."}
                   value={promptText}
                   onChange={(e) => setPromptText(e.target.value)}
                />
              </div>
              
              <button 
                onClick={handleProcess}
                disabled={!selectedImage || !promptText || editState.status === 'loading'}
                className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 transition-all shadow-lg shadow-primary/20"
              >
                {editState.status === 'loading' ? (
                  <><span className="animate-spin material-symbols-outlined">progress_activity</span> Processing...</>
                ) : (
                  <>
                    <span className="material-symbols-outlined">{activeTab === 'editor' ? 'auto_fix_high' : 'visibility'}</span>
                    {activeTab === 'editor' ? 'Apply Magic Edit' : 'Analyze Scene'}
                  </>
                )}
              </button>
            </section>

            {editState.error && (
              <div className="p-4 bg-red-500/10 text-red-500 text-xs rounded-xl border border-red-500/20">
                 {editState.error}
              </div>
            )}
          </div>
        </aside>
        
        <div className="flex-1 flex flex-col p-8 bg-[#0a0c10] relative chart-grid overflow-y-auto custom-scrollbar">
          <div className="max-w-5xl mx-auto w-full space-y-8">
            <div className="relative group w-full bg-[#1c1f27] rounded-3xl overflow-hidden shadow-2xl border border-white/5">
              <div className="aspect-video flex items-center justify-center">
                 {!selectedImage && (
                   <div className="text-center opacity-40">
                     <span className="material-symbols-outlined text-6xl mb-4 text-slate-600">image_search</span>
                     <p className="font-medium">Upload an asset to begin creative manipulation.</p>
                   </div>
                 )}
                 {selectedImage && (
                    <img 
                      src={activeTab === 'editor' ? (editState.imageUrl || selectedImage) : selectedImage} 
                      alt="Preview" 
                      className="max-h-full max-w-full object-contain"
                    />
                 )}
              </div>
              
              {editState.status === 'loading' && (
                <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-md flex flex-col items-center justify-center z-20">
                   <div className="w-64 space-y-4 text-center">
                      <p className="text-primary font-bold animate-pulse uppercase tracking-widest text-xs">AI is processing your request</p>
                      <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                         <div className="bg-primary h-full animate-[shimmer_2s_infinite]"></div>
                      </div>
                   </div>
                </div>
              )}
            </div>

            {analysisResult && (
               <div className="bg-[#161b26] border border-white/5 rounded-3xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="material-symbols-outlined text-primary">psychology</span>
                    <h3 className="font-bold text-lg">AI Vision Insight</h3>
                  </div>
                  <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm">
                    {analysisResult.split('\n').map((line, i) => <p key={i} className="mb-4">{line}</p>)}
                  </div>
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Lab;
