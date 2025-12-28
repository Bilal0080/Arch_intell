
import React, { useState } from 'react';
import { AppView } from './types';
import { PillarGrid } from './components/PillarGrid';
import { SpecArchitect } from './components/SpecArchitect';
import { JourneyTracker } from './components/JourneyTracker';
import { Blueprints } from './components/Blueprints';
import { AgenticTodoHub } from './components/AgenticTodoHub';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.DASHBOARD);

  const renderContent = () => {
    switch (view) {
      case AppView.DASHBOARD:
        return (
          <div className="space-y-16 py-12">
            <header className="text-center space-y-6 max-w-4xl mx-auto px-4 relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-64 h-64 bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full"></div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">
                Architecture of Intelligence Hackathon
              </div>
              <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter text-white leading-[1.1]">
                Mastering AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">Architectures</span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto font-light">
                Complete the 5-Phase <b>Evolution of Todo</b> project. Transition from Python Console apps to <b>Cloud-Native Agentic Hubs</b> on Kubernetes.
              </p>
              <div className="flex flex-wrap justify-center gap-6 mt-12">
                <button 
                  onClick={() => setView(AppView.TODO_HUB)}
                  className="px-10 py-5 bg-white text-black font-black rounded-2xl hover:bg-cyan-50 transition-all shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] flex items-center gap-2"
                >
                  Project Evolution Hub
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                </button>
                <button 
                  onClick={() => setView(AppView.ARCHITECT)}
                  className="px-10 py-5 bg-gray-900 text-white font-bold rounded-2xl border border-gray-800 hover:border-gray-600 transition-all"
                >
                  Architect a Spec
                </button>
              </div>
            </header>

            <section className="max-w-7xl mx-auto px-4 pb-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gray-900/40 p-10 rounded-3xl border border-gray-800 hover:border-cyan-500/30 transition-all group">
                  <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">🐍</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">Phase I: Core</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Begin with a Python console MVP. Master Spec-Kit Plus and Claude Code for pure intent-driven generation.</p>
                </div>
                <div className="bg-gray-900/40 p-10 rounded-3xl border border-gray-800 hover:border-purple-500/30 transition-all group">
                  <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">☁️</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">Phase II-III: Web</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Scale to Next.js and FastAPI with Neon DB. Integrate OpenAI ChatKit and MCP for conversational task management.</p>
                </div>
                <div className="bg-gray-900/40 p-10 rounded-3xl border border-gray-800 hover:border-pink-500/30 transition-all group">
                  <div className="w-14 h-14 bg-pink-500/10 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">☸️</div>
                  <h3 className="text-2xl font-bold mb-3 text-white">Phase IV-V: Ops</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Deploy to DigitalOcean Kubernetes (DOKS). Implement Kafka event-driven logic and Dapr runtime orchestration.</p>
                </div>
              </div>
            </section>
          </div>
        );
      case AppView.PILLARS:
        return (
          <div className="py-12 px-4 max-w-7xl mx-auto">
            <div className="mb-12 text-center space-y-4">
              <h2 className="text-5xl font-extrabold text-white uppercase tracking-tighter">The Nine Pillars</h2>
              <p className="text-gray-400 max-w-xl mx-auto">Foundational core for the Architecture of Intelligence project evolution.</p>
            </div>
            <PillarGrid />
          </div>
        );
      case AppView.ARCHITECT:
        return <SpecArchitect />;
      case AppView.JOURNEY:
        return (
          <div className="py-12 px-4">
             <div className="mb-12 text-center space-y-4">
              <h2 className="text-5xl font-extrabold text-white tracking-tighter uppercase">5-Phase Evolution</h2>
              <p className="text-gray-400 max-w-xl mx-auto">Track your journey from a Python Console app to an Advanced Cloud-Native AI Chatbot.</p>
            </div>
            <JourneyTracker />
          </div>
        );
      case AppView.BLUEPRINTS:
        return <Blueprints />;
      case AppView.TODO_HUB:
        return <AgenticTodoHub />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setView(AppView.DASHBOARD)}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-black text-2xl group-hover:rotate-[15deg] transition-all shadow-lg shadow-cyan-500/20">A</div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tighter leading-none">ArchIntelli</span>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none mt-1">Hackathon II</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {[
              { id: AppView.DASHBOARD, label: 'Dashboard' },
              { id: AppView.TODO_HUB, label: 'Evolution Hub' },
              { id: AppView.ARCHITECT, label: 'Spec Architect' },
              { id: AppView.JOURNEY, label: 'Evolution phases' },
              { id: AppView.PILLARS, label: 'Pillars' },
            ].map((btn) => (
              <button 
                key={btn.id}
                onClick={() => setView(btn.id)}
                className={`px-5 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${view === btn.id ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/20' : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900 border border-transparent'}`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <div className="lg:hidden flex items-center gap-4">
             <button onClick={() => setView(AppView.TODO_HUB)} className="px-4 py-2 bg-cyan-600 rounded-lg text-white text-xs font-bold">Project</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-16 px-4 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-gray-600 text-[10px] font-mono tracking-widest uppercase">
            &copy; 2024 ArchIntelli. Built with Gemini Pro Intelligence.
          </div>
          <div className="flex gap-8 text-[10px] font-mono tracking-widest uppercase text-gray-700">
            <span className="text-cyan-900">Python Console</span>
            <span className="text-purple-900">Next.js/FastAPI</span>
            <span className="text-blue-900">K8s/DOKS</span>
            <span className="text-green-900">Kafka/Dapr</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
