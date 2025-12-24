
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile, HistoryEvent } from '../../types';

interface Props {
  user: UserProfile;
  history: HistoryEvent[];
}

type FilterType = 'all' | 'income' | 'outcome';

const HistoryScreen: React.FC<Props> = ({ user, history }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredHistory = history.filter(event => {
    if (filter === 'all') return true;
    if (filter === 'income') return event.type === 'earn' || event.type === 'reward';
    if (filter === 'outcome') return event.type === 'spend';
    return true;
  });

  return (
    <div className="bg-background-light min-h-screen pb-20 animate-in slide-in-from-bottom duration-500">
      <header className="sticky top-0 z-50 flex items-center bg-white/90 backdrop-blur-md p-4 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="text-[#181310] flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100 transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="text-slate-900 text-lg font-bold leading-tight flex-1 text-center pr-10">تاریخچه فعالیت‌ها</h2>
      </header>

      <div className="max-w-md mx-auto">
        <div className="flex gap-3 p-4">
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-soft border border-slate-100">
            <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">موجودی سکه</p>
            <p className="text-slate-900 text-2xl font-black">{user.coins.toLocaleString('fa-IR')}</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 shadow-soft border border-slate-100">
            <p className="text-slate-400 text-[10px] font-bold uppercase mb-1">امتیاز تجربه</p>
            <p className="text-slate-900 text-2xl font-black">{user.xp.toLocaleString('fa-IR')}</p>
          </div>
        </div>

        {/* Tabs for Filtering History */}
        <div className="px-4 py-2">
          <div className="bg-slate-200/50 p-1.5 rounded-2xl flex relative shadow-inner">
            <button 
              onClick={() => setFilter('all')}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all duration-300 z-10 ${filter === 'all' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-500'}`}
            >
              همه
            </button>
            <button 
              onClick={() => setFilter('income')}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all duration-300 z-10 ${filter === 'income' ? 'bg-white text-green-600 shadow-md' : 'text-slate-500'}`}
            >
              دریافتی
            </button>
            <button 
              onClick={() => setFilter('outcome')}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all duration-300 z-10 ${filter === 'outcome' ? 'bg-white text-red-500 shadow-md' : 'text-slate-500'}`}
            >
              هزینه کرد
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white max-w-md mx-auto rounded-t-[2rem] shadow-soft overflow-hidden mt-4 min-h-[50vh]">
        {filteredHistory.length === 0 ? (
          <div className="p-12 text-center animate-in fade-in duration-500">
            <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">history_toggle_off</span>
            <p className="text-slate-400 font-bold">تراکنشی در این دسته‌بندی وجود ندارد</p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-300">
            {filteredHistory.map((event, idx) => (
              <div key={event.id} className={`flex items-center gap-4 p-4 ${idx !== filteredHistory.length - 1 ? 'border-b border-slate-50' : ''}`}>
                <div className={`size-12 shrink-0 rounded-2xl flex items-center justify-center 
                  ${event.type === 'earn' ? 'bg-green-50 text-green-600' : event.type === 'reward' ? 'bg-purple-50 text-purple-600' : 'bg-red-50 text-red-600'}`}>
                  <span className="material-symbols-outlined">{event.icon}</span>
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="text-slate-900 text-sm font-bold">{event.title}</p>
                  <p className="text-slate-400 text-[10px]">{event.subtitle}</p>
                </div>
                <div className="text-left">
                  <p className={`text-sm font-black ${event.type === 'earn' ? 'text-green-600' : event.type === 'reward' ? 'text-purple-600' : 'text-red-500'}`}>{event.value}</p>
                  <p className="text-slate-400 text-[10px]">{event.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryScreen;
