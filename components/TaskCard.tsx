
import React from 'react';
import { NalaTask, TaskStatus, Urgency } from '../types';

interface TaskCardProps {
  task: NalaTask;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.POSTED: return 'bg-amber-100 text-amber-700 border-amber-200';
      case TaskStatus.MATCHED: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case TaskStatus.IN_PROGRESS: return 'bg-blue-100 text-blue-700 border-blue-200';
      case TaskStatus.COMPLETED: return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(task.status)}`}>
          {task.status}
        </span>
        <span className="text-xs text-slate-400 font-medium">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">{task.title}</h3>
      <p className="text-slate-600 text-sm mb-4 line-clamp-3 leading-relaxed">{task.description}</p>
      
      <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 border-t border-slate-50 pt-4">
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          {task.location}
        </div>
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          {task.urgency}
        </div>
      </div>

      {task.matchedRunner && (
        <div className="mt-6 p-3 bg-slate-50 rounded-xl flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-200 rounded-full flex items-center justify-center font-bold text-indigo-700">
            {task.matchedRunner.name[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 mb-0.5">
              <h4 className="text-xs font-bold text-slate-900">{task.matchedRunner.name}</h4>
              {task.matchedRunner.isVerified && (
                <div className="flex items-center gap-0.5 bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-full border border-blue-100 shadow-sm" title="NALA Verified Runner">
                  <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-[8px] font-black uppercase tracking-tighter">Verified</span>
                </div>
              )}
            </div>
            <div className="flex items-center text-[10px] text-slate-500">
              <span className="text-amber-500 mr-1">★</span> {task.matchedRunner.rating} • {task.matchedRunner.completedTasks} reliefs
            </div>
          </div>
          <button className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-indigo-700">
            Chat
          </button>
        </div>
      )}

      {task.status === TaskStatus.POSTED && (
        <div className="mt-6 flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 text-slate-400 animate-pulse">
            <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
            Matching with runners...
          </span>
          <span className="font-bold text-slate-900">₹{task.budget}</span>
        </div>
      )}
    </div>
  );
};

export default TaskCard;
