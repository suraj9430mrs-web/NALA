
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskCard from './components/TaskCard';
import { NalaTask, TaskStatus, Runner } from './types';

const MOCK_RUNNERS: Runner[] = [
  { id: '1', name: 'Arjun K.', rating: 4.9, completedTasks: 142, isVerified: true, specialties: ['Electronics', 'Errands'], joinedDate: '2023-05-12', bio: 'Expert in electronics and home repairs with 5+ years experience.' },
  { id: '2', name: 'Priya S.', rating: 4.8, completedTasks: 89, isVerified: true, specialties: ['Shopping', 'Home Care'], joinedDate: '2023-08-20', bio: 'Dedicated to helping the community with errands and shopping needs.' },
];

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'post' | 'tasks'>('home');
  const [tasks, setTasks] = useState<NalaTask[]>([]);
  const [isMatching, setIsMatching] = useState(false);

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem('nala_tasks');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('nala_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handlePostTask = (task: NalaTask) => {
    setTasks([task, ...tasks]);
    setView('tasks');
    
    // Simulate runner matching after 3 seconds
    setTimeout(() => {
      setTasks(prev => prev.map(t => 
        t.id === task.id 
        ? { ...t, status: TaskStatus.MATCHED, matchedRunner: MOCK_RUNNERS[Math.floor(Math.random() * MOCK_RUNNERS.length)] } 
        : t
      ));
    }, 4000);
  };

  return (
    <div className="min-h-screen pb-20">
      <Navbar onNavigate={setView} activeView={view} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {view === 'home' && (
          <div className="space-y-16 py-12">
            <div className="text-center space-y-6">
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-tight">
                Get <span className="text-indigo-600">relief</span>, not just delivery.
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
                Connect with verified local humans to solve your urgent, real-world problems. Asset-light, trust-first, zero-inventory.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <button 
                  onClick={() => setView('post')}
                  className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 active:scale-95"
                >
                  Post a Need
                </button>
                <button 
                  onClick={() => setView('tasks')}
                  className="bg-white text-slate-700 border-2 border-slate-200 px-10 py-5 rounded-2xl font-bold text-lg hover:border-slate-300 transition"
                >
                  Track My Reliefs
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Post a Need', desc: 'Custom requests with budget & urgency. No catalog browsing.', icon: '📝' },
                { title: 'Verified Runners', desc: 'Matched with local experts who handle it end-to-end.', icon: '🛡️' },
                { title: 'Peace of Mind', desc: 'Escrow payments. You only pay for a solved problem.', icon: '🤝' }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
              <div className="relative z-10 max-w-xl">
                <h2 className="text-3xl font-bold mb-4">Trust is our Moat.</h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  Unlike delivery apps, NALA treats trust as infrastructure. Every runner undergoes full KYC verification and address checks before joining our network.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="text-green-400">✓</span> KYC Verified
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="text-green-400">✓</span> Escrow Secured
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="text-green-400">✓</span> Address Checked
                  </div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="text-green-400">✓</span> Rating Gated
                  </div>
                </div>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-gradient-to-l from-indigo-500/20 to-transparent hidden md:block"></div>
            </div>
          </div>
        )}

        {view === 'post' && (
          <div className="py-8">
            <button onClick={() => setView('home')} className="mb-6 flex items-center text-slate-500 hover:text-slate-900 transition font-medium">
              ← Back to home
            </button>
            <TaskForm onSubmit={handlePostTask} />
          </div>
        )}

        {view === 'tasks' && (
          <div className="py-8">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-black text-slate-900">Your Reliefs</h1>
                <p className="text-slate-500">Tracking {tasks.length} active and past requests.</p>
              </div>
              <button 
                onClick={() => setView('post')}
                className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition text-sm"
              >
                New Need +
              </button>
            </div>
            
            {tasks.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                <div className="text-5xl mb-4">✨</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No active needs</h3>
                <p className="text-slate-500 mb-6">Need something urgent? Our runners are ready.</p>
                <button 
                  onClick={() => setView('post')}
                  className="text-indigo-600 font-bold hover:underline"
                >
                  Post your first need →
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Floating Gemini Assistant for Help */}
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-200 hover:scale-110 transition active:scale-95 group relative">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span className="absolute bottom-full right-0 mb-3 w-48 bg-slate-900 text-white text-[10px] p-2 rounded-lg opacity-0 group-hover:opacity-100 transition pointer-events-none">
            Hi! I'm NALA's AI assistant. Need help phrasing your request?
          </span>
        </button>
      </div>

      <footer className="mt-20 border-t border-slate-200 py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-slate-900 rounded flex items-center justify-center mr-2">
              <span className="text-white text-xs font-bold">N</span>
            </div>
            <span className="font-bold text-slate-900">NALA</span>
          </div>
          <div className="text-xs text-slate-400 font-medium">
            © 2024 NALA Platform. Service-first. Trust-driven.
          </div>
          <div className="flex gap-6 text-xs text-slate-500 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600 transition">Runner Terms</a>
            <a href="#" className="hover:text-indigo-600 transition">User Protection</a>
            <a href="#" className="hover:text-indigo-600 transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
