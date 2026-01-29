
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { Project } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const recentProjects: Project[] = [
    { id: '1', title: 'Cyberpunk Metropolis', views: '142.4k', time: '2h ago', img: 'https://picsum.photos/seed/cyber/800/450', type: 'video' },
    { id: '2', title: 'Mountain Mist Drone', views: '45.2k', time: '5h ago', img: 'https://picsum.photos/seed/mist/800/450', type: 'video' },
    { id: '3', title: 'Brand Identity Analysis', views: 'Completed', time: '1d ago', img: 'https://picsum.photos/seed/brand/800/450', type: 'analysis' },
    { id: '4', title: 'Abstract Light Trails', views: '8.1k', time: 'Rendering', img: 'https://picsum.photos/seed/light/800/450', type: 'video' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background-dark">
      <Sidebar activePage="dashboard" />
      <main className="flex-1 overflow-y-auto bg-background-dark custom-scrollbar chart-grid">
        <Header />
        <div className="p-8 max-w-7xl mx-auto space-y-10">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div className="space-y-1">
              <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Nexus <span className="text-primary">Dashboard</span></h2>
              <p className="text-slate-500 font-medium flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-ping"></span>
                AI Engine Online. 4 tasks completed today.
              </p>
            </div>
            <div className="flex bg-[#161b26] p-1.5 rounded-2xl border border-white/5 shadow-xl">
              <button className="px-6 py-2 bg-primary text-white text-xs font-black rounded-xl shadow-lg shadow-primary/20">WEEKLY</button>
              <button className="px-6 py-2 text-slate-500 text-xs font-black hover:text-white transition-colors">MONTHLY</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 p-8 rounded-[2rem] hover:scale-[1.02] transition-all cursor-pointer group" onClick={() => navigate('/studio')}>
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                <span className="material-symbols-outlined text-8xl">movie</span>
              </div>
              <div className="relative z-10 space-y-4">
                <div className="size-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl shadow-primary/20 mb-6">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Generate <br/>Magic Video</h3>
                <p className="text-slate-400 text-sm font-medium">Create cinematic 4K videos using the new Veo 3.1 model.</p>
                <div className="pt-4 flex items-center text-primary text-xs font-black uppercase tracking-widest gap-2">
                  Launch Studio <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#161b26] border border-white/5 p-8 rounded-[2rem] hover:scale-[1.02] transition-all cursor-pointer group" onClick={() => navigate('/lab')}>
              <div className="relative z-10 space-y-4">
                <div className="size-12 bg-white/5 rounded-2xl flex items-center justify-center text-white border border-white/10 mb-6 group-hover:bg-primary/20 group-hover:border-primary/40 transition-colors">
                  <span className="material-symbols-outlined">auto_fix_high</span>
                </div>
                <h3 className="text-2xl font-black text-white uppercase tracking-tight">Creative <br/>Optimization</h3>
                <p className="text-slate-400 text-sm font-medium">Refine textures, analyze scenes, and upscale assets instantly.</p>
                <div className="pt-4 flex items-center text-slate-400 text-xs font-black uppercase tracking-widest gap-2 group-hover:text-white transition-colors">
                  Open Creative Lab <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </div>

            <div className="bg-[#161b26] border border-white/5 p-8 rounded-[2rem] flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-6">
                   <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Network Status</span>
                   <div className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded">OPTIMAL</div>
                </div>
                <div className="flex items-end gap-1.5 h-24 mb-6">
                  {[30, 70, 45, 90, 60, 100, 80, 50, 70, 85].map((h, i) => (
                    <div key={i} className="flex-1 bg-primary/20 rounded-t-lg group relative" style={{height: `${h}%`}}>
                       <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg"></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-between items-end">
                 <div>
                   <p className="text-[10px] font-bold text-slate-500 uppercase">Daily Reach</p>
                   <p className="text-2xl font-black text-white">2.4M</p>
                 </div>
                 <div className="text-right">
                   <p className="text-emerald-500 text-xs font-bold">+12%</p>
                   <p className="text-[10px] text-slate-500 font-bold">VS YESTERDAY</p>
                 </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Recent Artifacts</h3>
              <button className="text-primary text-xs font-black uppercase tracking-widest hover:underline">Full Archive</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentProjects.map((project) => (
                <div key={project.id} className="group cursor-pointer">
                  <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 border border-white/5 shadow-lg">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{backgroundImage: `url('${project.img}')`}}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute top-3 right-3">
                       <div className="px-2 py-1 bg-black/40 backdrop-blur rounded-lg text-[10px] font-bold text-white border border-white/10 uppercase">{project.type}</div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                       <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity">play_arrow</span>
                       <span className="text-[10px] font-black text-white/60">{project.time}</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-sm text-white group-hover:text-primary transition-colors">{project.title}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{project.views} interactions</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
