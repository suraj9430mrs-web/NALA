
import React, { useState } from 'react';
import { Urgency, TaskStatus } from '../types';
import { refineTaskDescription } from '../services/geminiService';

interface TaskFormProps {
  onSubmit: (task: any) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    urgency: Urgency.LOW,
    budget: 200,
    location: '',
  });

  const handleRefine = async () => {
    if (!taskData.description) return;
    setLoading(true);
    try {
      const refined = await refineTaskDescription(taskData.description);
      setTaskData({ ...taskData, description: refined || taskData.description });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      status: TaskStatus.POSTED,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-8 max-w-2xl mx-auto border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step === s ? 'bg-indigo-600 text-white' : step > s ? 'bg-green-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
              {step > s ? '✓' : s}
            </div>
            {s < 3 && <div className={`h-1 w-12 md:w-24 mx-2 rounded ${step > s ? 'bg-green-500' : 'bg-slate-100'}`} />}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">What do you need help with?</h2>
              <p className="text-slate-500 text-sm mb-4">Describe the problem, not just an item.</p>
              <textarea
                required
                className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                placeholder="Example: My elderly mother is alone and her blood pressure monitor just stopped working. Need someone to get a new one and show her how to use it..."
                value={taskData.description}
                onChange={(e) => setTaskData({ ...taskData, description: e.target.value, title: e.target.value.substring(0, 40) + '...' })}
              />
              <button
                type="button"
                onClick={handleRefine}
                disabled={loading || !taskData.description}
                className="mt-3 flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-700 disabled:opacity-50"
              >
                {loading ? 'Refining...' : '✨ Use AI to refine my request'}
              </button>
            </div>
            <button
              type="button"
              onClick={nextStep}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition"
            >
              Next: Details
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Urgency & Location</h2>
              <p className="text-slate-500 text-sm mb-6">How fast do you need relief?</p>
              
              <div className="space-y-4">
                {Object.values(Urgency).map((u) => (
                  <label key={u} className={`flex items-center p-4 rounded-xl border-2 cursor-pointer transition ${taskData.urgency === u ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}>
                    <input
                      type="radio"
                      name="urgency"
                      className="w-5 h-5 text-indigo-600"
                      checked={taskData.urgency === u}
                      onChange={() => setTaskData({ ...taskData, urgency: u })}
                    />
                    <span className="ml-3 font-medium text-slate-700">{u}</span>
                  </label>
                ))}
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Service Location (Area/City)</label>
                <input
                  type="text"
                  required
                  className="w-full p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 transition"
                  placeholder="e.g. Indiranagar, Bangalore"
                  value={taskData.location}
                  onChange={(e) => setTaskData({ ...taskData, location: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-slate-200 transition">Back</button>
              <button type="button" onClick={nextStep} className="flex-1 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">Budget</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">Service Budget</h2>
              <p className="text-slate-500 text-sm mb-8">What are you willing to pay for this relief? (Excluding material costs)</p>
              
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-400">₹</span>
                <input
                  type="number"
                  className="w-full p-6 pl-12 rounded-2xl border-2 border-indigo-600 text-3xl font-bold focus:outline-none"
                  value={taskData.budget}
                  onChange={(e) => setTaskData({ ...taskData, budget: parseInt(e.target.value) })}
                />
              </div>
              
              <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <h4 className="text-indigo-900 font-bold text-sm mb-1">💡 Transparent Pricing</h4>
                <p className="text-indigo-700 text-xs">A service fee of ₹49 is included. Your payment is held in escrow and only released after your runner solves the problem.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={prevStep} className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-slate-200 transition">Back</button>
              <button type="submit" className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition">Post Need</button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default TaskForm;
