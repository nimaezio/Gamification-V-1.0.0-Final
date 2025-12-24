
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile } from '../../types';

interface Props {
  user: UserProfile;
}

const LeaderboardScreen: React.FC<Props> = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'weekly' | 'alltime'>('weekly');

  const weeklyLeaders = [
    { rank: 4, name: "رضا تهرانی", level: "طلایی", xp: 1900, img: "https://picsum.photos/200?random=4" },
    { rank: 5, name: "مریم حسینی", level: "نقره‌ای", xp: 1850, img: "https://picsum.photos/200?random=5" },
    { rank: 6, name: "کیان پارسا", level: "برنزی", xp: 1720, img: "https://picsum.photos/200?random=6" },
  ];

  const allTimeLeaders = [
    { rank: 4, name: "نازنین راد", level: "الماس", xp: 12400, img: "https://picsum.photos/200?random=10" },
    { rank: 5, name: "پویا کریمی", level: "طلایی", xp: 11200, img: "https://picsum.photos/200?random=11" },
    { rank: 6, name: "هلیا محمدی", level: "طلایی", xp: 9800, img: "https://picsum.photos/200?random=12" },
  ];

  const weeklyTop3 = [
    { rank: 2, name: "سارا", xp: "۲,۳۰۰", img: "https://picsum.photos/200?random=1" },
    { rank: 1, name: "امیرعلی", xp: "۲,۵۰۰", img: user.avatar },
    { rank: 3, name: "محمد", xp: "۲,۱۰۰", img: "https://picsum.photos/200?random=3" }
  ];

  const allTimeTop3 = [
    { rank: 2, name: "علی سعیدی", xp: "۱۵,۲۰۰", img: "https://picsum.photos/200?random=7" },
    { rank: 1, name: "سحر دولتی", xp: "۱۸,۹۰۰", img: "https://picsum.photos/200?random=8" },
    { rank: 3, name: "فرهاد مجیدی", xp: "۱۳,۴۰۰", img: "https://picsum.photos/200?random=9" }
  ];

  const currentLeaders = activeTab === 'weekly' ? weeklyLeaders : allTimeLeaders;
  const currentTop3 = activeTab === 'weekly' ? weeklyTop3 : allTimeTop3;

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-44 animate-in slide-in-from-left duration-500">
      <header className="sticky top-0 z-[60] bg-surface/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors text-text-main">
            <span className="material-symbols-outlined text-2xl">arrow_forward</span>
          </button>
          <h1 className="text-lg font-bold text-text-main">برترین‌ها</h1>
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition-colors text-text-main">
            <span className="material-symbols-outlined text-2xl">stars</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-md mx-auto relative">
        {/* Tabs - Higher Z-index and safe padding */}
        <div className="px-4 py-4 relative z-50">
          <div className="bg-gray-100 p-1.5 rounded-2xl flex relative shadow-inner">
            <button 
              onClick={() => setActiveTab('weekly')}
              className={`flex-1 py-2.5 text-sm font-black rounded-xl transition-all duration-300 z-10 ${activeTab === 'weekly' ? 'bg-white text-primary shadow-md' : 'text-slate-400'}`}
            >
              هفتگی
            </button>
            <button 
              onClick={() => setActiveTab('alltime')}
              className={`flex-1 py-2.5 text-sm font-black rounded-xl transition-all duration-300 z-10 ${activeTab === 'alltime' ? 'bg-white text-primary shadow-md' : 'text-slate-400'}`}
            >
              کل ادوار
            </button>
          </div>
        </div>

        {/* Podium Area - Increased pt-24 to give space for the crown icon */}
        <div className={`px-4 pt-24 pb-10 relative z-10 transition-all duration-500 ${activeTab === 'alltime' ? 'bg-gradient-to-b from-transparent to-amber-50/30' : ''}`}>
          <div className="flex items-end justify-center gap-3 text-center">
            {/* Rank 2 */}
            <div className="flex flex-col items-center gap-2 w-1/3 order-1 animate-in slide-in-from-bottom-8 duration-700">
              <div className="relative">
                <div className="w-20 h-20 rounded-full p-1 podium-gradient-silver shadow-lg">
                  <div className="w-full h-full rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img alt="Rank 2" className="w-full h-full object-cover" src={currentTop3[0].img}/>
                  </div>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white text-gray-600 font-black text-sm w-7 h-7 flex items-center justify-center rounded-full border border-gray-200 shadow-md">۲</div>
              </div>
              <p className="font-bold text-xs text-text-main mt-3 truncate w-full">{currentTop3[0].name}</p>
              <div className="flex items-center gap-1 justify-center bg-slate-100 px-2 py-0.5 rounded-full">
                <span className="text-[10px] text-slate-600 font-black">{currentTop3[0].xp}</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase">XP</span>
              </div>
            </div>

            {/* Rank 1 */}
            <div className="flex flex-col items-center gap-2 w-1/3 -mt-10 order-2 z-20 animate-in slide-in-from-bottom-12 duration-1000">
              <div className="relative">
                <div className="absolute -top-11 left-1/2 text-gold crown-icon z-0">
                  <span className="material-symbols-outlined text-5xl drop-shadow-[0_4px_10px_rgba(255,215,0,0.5)]" style={{ fontVariationSettings: "'FILL' 1" }}>crown</span>
                </div>
                <div className="w-24 h-24 rounded-full p-1.5 podium-gradient-gold shadow-[0_10px_30px_rgba(255,215,0,0.3)]">
                  <div className="w-full h-full rounded-full border-4 border-white bg-gray-200 overflow-hidden">
                    <img alt="Rank 1" className="w-full h-full object-cover" src={currentTop3[1].img}/>
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-primary text-white font-black text-base px-3.5 py-1 rounded-full border-2 border-white shadow-lg z-20">۱</div>
              </div>
              <p className="font-black text-sm text-text-main mt-5 truncate w-full">{currentTop3[1].name}</p>
              <div className="flex items-center gap-1 justify-center bg-primary/10 px-2.5 py-1 rounded-full border border-primary/10">
                <span className="text-xs text-primary font-black">{currentTop3[1].xp}</span>
                <span className="text-[8px] text-primary font-bold uppercase">XP</span>
              </div>
            </div>

            {/* Rank 3 */}
            <div className="flex flex-col items-center gap-2 w-1/3 order-3 animate-in slide-in-from-bottom-8 duration-700 delay-150">
              <div className="relative">
                <div className="w-20 h-20 rounded-full p-1 podium-gradient-bronze shadow-lg">
                  <div className="w-full h-full rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img alt="Rank 3" className="w-full h-full object-cover" src={currentTop3[2].img}/>
                  </div>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-white text-gray-600 font-black text-sm w-7 h-7 flex items-center justify-center rounded-full border border-gray-200 shadow-md">۳</div>
              </div>
              <p className="font-bold text-xs text-text-main mt-3 truncate w-full">{currentTop3[2].name}</p>
              <div className="flex items-center gap-1 justify-center bg-slate-100 px-2 py-0.5 rounded-full">
                <span className="text-[10px] text-slate-600 font-black">{currentTop3[2].xp}</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase">XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* List of other participants */}
        <div className={`bg-surface rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.03)] px-4 pt-8 pb-4 -mx-2 flex-1 relative z-30 border-t border-gray-50 ${activeTab === 'alltime' ? 'bg-white shadow-[0_-20px_50px_rgba(255,215,0,0.05)]' : ''}`}>
          <div className="flex items-center justify-between px-4 mb-6">
             <span className="text-xs text-text-muted font-black tracking-widest uppercase">
               {activeTab === 'weekly' ? 'سایر قهرمانان هفته' : 'تالار افتخارات کل ادوار'}
             </span>
             <div className="size-1.5 bg-slate-200 rounded-full"></div>
          </div>
          
          <div className="flex flex-col gap-2">
            {currentLeaders.map((leader, idx) => (
              <div key={idx} className={`flex items-center gap-4 p-4 rounded-3xl transition-all hover:scale-[1.02] border ${activeTab === 'alltime' ? 'bg-amber-50/10 border-amber-100/30' : 'bg-white border-transparent shadow-sm'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${leader.rank <= 3 ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400 border border-slate-100'}`}>
                  {leader.rank}
                </div>
                <div className="w-12 h-12 rounded-2xl bg-gray-100 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                  <img alt={leader.name} className="w-full h-full object-cover" src={leader.img}/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-black text-slate-800 truncate text-sm">{leader.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-lg ${leader.level === 'الماس' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                      {leader.level}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                    <span className="text-[9px] text-slate-400 font-bold">بهترین رکورد</span>
                  </div>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-1 justify-end">
                    <span className="text-slate-800 font-black text-sm">{leader.xp.toLocaleString('fa-IR')}</span>
                    <span className="text-[9px] text-slate-400 font-bold">XP</span>
                  </div>
                  {activeTab === 'alltime' && (
                    <div className="flex items-center gap-0.5 text-green-500 text-[8px] font-bold justify-end">
                       <span className="material-symbols-outlined text-[10px]">trending_up</span>
                       <span>ارتقا</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* User Rank Stick - Positioned above NavigationBar */}
      <div className="fixed bottom-[72px] left-0 right-0 w-full z-[80] bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
        <div className="w-full h-1 bg-slate-50">
          <div 
            className="h-full bg-primary transition-all duration-1000 shadow-[0_0_12px_rgba(255,96,10,0.4)] relative"
            style={{ width: activeTab === 'weekly' ? '75%' : '45%' }}
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border-2 border-primary animate-pulse"></div>
          </div>
        </div>
        <div className="flex items-center gap-4 px-5 py-3.5 max-w-md mx-auto">
          <div className="flex flex-col items-center justify-center">
            <span className="text-[8px] text-slate-400 font-bold mb-0.5 uppercase tracking-tighter">رتبه شما</span>
            <div className="bg-primary/5 px-3 py-0.5 rounded-xl border border-primary/10">
              <span className="text-primary font-black text-lg leading-none">{activeTab === 'weekly' ? '۱۲' : '۸۴'}</span>
            </div>
          </div>
          <div className="relative group">
            <div className="w-11 h-11 p-0.5 rounded-2xl border-2 border-primary/20 shrink-0 overflow-hidden shadow-inner">
              <img alt="Me" className="w-full h-full rounded-2xl object-cover" src={user.avatar}/>
            </div>
          </div>
          <div className="flex-1">
            <p className="font-black text-slate-800 text-xs">شما (امیرعلی)</p>
            <p className="text-[9px] text-slate-400 font-bold mt-0.5">
              {activeTab === 'weekly' ? '۵۰ امتیاز تا رتبه ۱۱' : '۸۰۰ امتیاز تا الماس'}
            </p>
          </div>
          <div className="text-left">
             <div className="flex items-center gap-1 bg-slate-900 text-white px-3 py-1.5 rounded-2xl shadow-xl">
               <span className="text-sm font-black">{activeTab === 'weekly' ? user.xp.toLocaleString('fa-IR') : '۴,۹۵۰'}</span>
               <span className="text-[8px] opacity-60 font-bold uppercase tracking-tighter">XP</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardScreen;
