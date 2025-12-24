
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserProfile, Mission, HistoryEvent } from '../../types';
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  updateBalance: (xp: number, coins: number, spins?: number) => void;
  addHistory: (event: Omit<HistoryEvent, 'id'>) => void;
}

const MissionsScreen: React.FC<Props> = ({ user, updateBalance, addHistory }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'one-time'>('weekly');
  
  // شبیه‌سازی وضعیت ماموریت‌های انجام شده
  const [claimedMissionIds, setClaimedMissionIds] = useState<string[]>(['w_mock_1']);
  const [claimedTierIds, setClaimedTierIds] = useState<string[]>([]);

  const MISSIONS: Mission[] = useMemo(() => [
    {
      id: 'w1',
      title: 'خرید از دسته پروتئینی',
      description: 'حداقل یک سفارش شامل مرغ یا گوشت ثبت کنید.',
      rewardXp: 25,
      rewardCoins: 0,
      progress: 1,
      total: 1,
      category: 'shopping',
      period: 'weekly',
      isClaimed: false
    },
    {
      id: 'w2',
      title: 'سفارش بالای ۵۰۰ هزار تومان',
      description: 'یک سبد خرید با مبلغ نهایی بیش از ۵۰۰ هزار تومان داشته باشید.',
      rewardXp: 40,
      rewardCoins: 0,
      progress: 0,
      total: 1,
      category: 'shopping',
      period: 'weekly',
      isClaimed: false
    },
    {
      id: 'w3',
      title: 'ثبت نظر با عکس',
      description: 'برای محصولات خریداری شده نظر به همراه عکس ثبت کنید.',
      rewardXp: 20,
      rewardCoins: 0,
      progress: 2,
      total: 3,
      category: 'social',
      period: 'weekly',
      isClaimed: false,
      isRecurring: true
    },
    {
      id: 'w4',
      title: 'دعوت از دوستان جدید',
      description: 'لینک دعوت خود را برای دوستانتان بفرستید.',
      rewardXp: 30,
      rewardCoins: 0,
      progress: 0,
      total: 1,
      category: 'social',
      period: 'weekly',
      isClaimed: false
    },
    {
      id: 'o1',
      title: 'تکمیل اولین خرید',
      description: 'اولین سفارش خود را با موفقیت تحویل بگیرید.',
      rewardXp: 150,
      rewardCoins: 0,
      progress: 1,
      total: 1,
      category: 'onboarding',
      period: 'one-time',
      isClaimed: false
    },
    {
      id: 'o2',
      title: 'نصب اپلیکیشن',
      description: 'نسخه موبایل اپلیکیشن را نصب و وارد شوید.',
      rewardXp: 80,
      rewardCoins: 0,
      progress: 1,
      total: 1,
      category: 'onboarding',
      period: 'one-time',
      isClaimed: false
    }
  ], []);

  // محاسبات پیشرفت پاداش‌ها
  const weeklyCompletedCount = claimedMissionIds.filter(id => id.startsWith('w')).length;
  // برای ماهانه، مجموع ماموریت‌های هفتگی انجام شده در کل ماه (شامل هفته‌های قبل)
  const monthlyCompletedCount = weeklyCompletedCount + 5; 

  const weeklyTiers = [
    { threshold: 1, coins: 2 },
    { threshold: 2, coins: 5 },
    { threshold: 3, coins: 10 }
  ];

  const monthlyTiers = [
    { threshold: 4, coins: 10 },
    { threshold: 8, coins: 25 },
    { threshold: 12, coins: 50 }
  ];

  const handleClaimXP = (mission: Mission) => {
    if (claimedMissionIds.includes(mission.id)) return;
    setClaimedMissionIds(prev => [...prev, mission.id]);
    updateBalance(mission.rewardXp, 0);
    
    addHistory({
      type: 'earn',
      title: `تکمیل ماموریت: ${mission.title}`,
      subtitle: 'دریافت امتیاز تجربه',
      value: `+${mission.rewardXp} XP`,
      timestamp: 'الان',
      icon: 'military_tech'
    });

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#3B82F6', '#60A5FA']
    });
  };

  const handleClaimCoins = (tierId: string, coins: number, threshold: number, period: string) => {
    if (claimedTierIds.includes(tierId)) return;
    setClaimedTierIds(prev => [...prev, tierId]);
    updateBalance(0, coins);
    
    addHistory({
      type: 'earn',
      title: `پاداش حد نصاب ${period === 'weekly' ? 'هفتگی' : 'ماهانه'}`,
      subtitle: `انجام ${threshold} ماموریت`,
      value: `+${coins} سکه`,
      timestamp: 'الان',
      icon: 'database'
    });

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FFA500', '#FF600A']
    });
  };

  const renderTierProgress = (tiers: typeof weeklyTiers, current: number, period: string) => {
    const maxThreshold = tiers[tiers.length - 1].threshold;
    const nextTier = tiers.find(t => t.threshold > current);
    
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-white font-black text-lg">پاداش ویژه {period === 'weekly' ? 'هفته' : 'ماه'}</h3>
            <p className="text-white/60 text-[10px] font-bold mt-1">
              {nextTier 
                ? `${nextTier.threshold - current} ماموریت دیگر تا دریافت ${nextTier.coins} سکه`
                : 'تمامی پاداش‌های این دوره دریافت شد!'}
            </p>
          </div>
          <div className="text-left">
            <div className="text-[10px] text-white/40 font-black uppercase">زمان باقیمانده</div>
            <div className="text-xs font-black text-amber-400">{period === 'weekly' ? '۳ روز' : '۱۸ روز'}</div>
          </div>
        </div>

        <div className="relative pt-6 pb-2">
          {/* Progress Bar Container */}
          <div className="h-2.5 w-full bg-white/10 rounded-full relative overflow-visible">
            <div 
              className={`h-full rounded-full bg-gradient-to-r from-primary to-orange-400 transition-all duration-1000 shadow-glow`}
              style={{ width: `${Math.min(100, (current / maxThreshold) * 100)}%` }}
            ></div>

            {/* Threshold Markers */}
            {tiers.map((tier, idx) => {
              const pos = (tier.threshold / maxThreshold) * 100;
              const isMet = current >= tier.threshold;
              const tierId = `${period}_tier_${tier.threshold}`;
              const isClaimed = claimedTierIds.includes(tierId);

              return (
                <div key={idx} className="absolute top-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${pos}%` }}>
                  <div className={`size-4 rounded-full border-2 transition-all duration-500 ${isMet ? 'bg-primary border-white scale-110' : 'bg-slate-700 border-slate-600'}`}></div>
                  
                  {/* Reward Label Above */}
                  <div className="absolute -top-7 flex items-center gap-0.5 whitespace-nowrap">
                    <span className={`text-[10px] font-black ${isMet ? 'text-amber-400' : 'text-slate-500'}`}>{tier.coins}</span>
                    <span className={`material-symbols-outlined text-[10px] ${isMet ? 'text-amber-400' : 'text-slate-500'}`} style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                  </div>

                  {/* Action Button Below */}
                  {isMet && !isClaimed && (
                    <button 
                      onClick={() => handleClaimCoins(tierId, tier.coins, tier.threshold, period)}
                      className="absolute -bottom-9 bg-white text-slate-900 text-[8px] font-black px-2.5 py-1.5 rounded-lg shadow-xl animate-bounce hover:scale-105 active:scale-95 transition-all"
                    >
                      دریافت
                    </button>
                  )}
                  {isClaimed && (
                    <div className="absolute -bottom-8 text-green-400 flex flex-col items-center">
                       <span className="material-symbols-outlined text-sm">verified</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light pb-24 animate-in slide-in-from-right duration-500">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-2xl text-slate-800">arrow_forward</span>
          </button>
          <h1 className="text-lg font-black text-slate-800">ماموریت‌های جایزه‌دار</h1>
          <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/10">
            <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
            <span className="text-xs font-black text-primary">{user.coins.toLocaleString('fa-IR')}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-md mx-auto px-4 py-4">
        {/* Tab Selection */}
        <div className="bg-slate-200/50 p-1.5 rounded-2xl flex shadow-inner mb-6">
          {(['weekly', 'monthly', 'one-time'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-[11px] font-black rounded-xl transition-all duration-300 ${
                activeTab === tab ? 'bg-white text-primary shadow-md' : 'text-slate-500'
              }`}
            >
              {tab === 'weekly' ? 'هفتگی' : tab === 'monthly' ? 'ماهانه' : 'یک‌باره'}
            </button>
          ))}
        </div>

        {/* Bonus Progress Card (Visible in Weekly and Monthly tabs) */}
        {activeTab === 'weekly' && (
          <div className="bg-slate-900 rounded-[2.5rem] p-6 shadow-2xl mb-8 overflow-hidden relative border border-white/5">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            {renderTierProgress(weeklyTiers, weeklyCompletedCount, 'weekly')}
          </div>
        )}

        {activeTab === 'monthly' && (
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[2.5rem] p-7 shadow-2xl mb-8 overflow-hidden relative border border-white/10">
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl -mr-24 -mt-24"></div>
            {renderTierProgress(monthlyTiers, monthlyCompletedCount, 'monthly')}
            
            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-3">
               <div className="size-10 bg-amber-400/20 text-amber-400 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">workspace_premium</span>
               </div>
               <div className="flex-1">
                  <h4 className="text-[11px] font-black text-white">هدف بزرگ ماه</h4>
                  <p className="text-[9px] text-white/50 mt-0.5">انجام ۱۲ ماموریت هفتگی برای دریافت ۵۰ سکه طلایی</p>
               </div>
            </div>
          </div>
        )}

        {/* Missions List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2 px-1">
             <div className="flex items-center gap-2">
                <div className={`w-1 h-5 rounded-full ${activeTab === 'weekly' ? 'bg-primary' : activeTab === 'monthly' ? 'bg-blue-500' : 'bg-purple-500'}`}></div>
                <h3 className="text-sm font-black text-slate-800">
                  {activeTab === 'weekly' ? 'ماموریت‌های این هفته' : activeTab === 'monthly' ? 'وضعیت چالش ماهانه' : 'ماموریت‌های آغازین'}
                </h3>
             </div>
             {activeTab === 'one-time' && (
               <span className="text-[10px] font-bold text-slate-400">فقط یکبار قابل انجام</span>
             )}
          </div>

          {(activeTab === 'monthly' ? [] : MISSIONS.filter(m => m.period === activeTab)).map((mission) => {
            const isDone = claimedMissionIds.includes(mission.id);
            const canClaim = !isDone && mission.progress >= mission.total;
            const progressRatio = (mission.progress / mission.total) * 100;

            return (
              <div key={mission.id} className={`bg-white rounded-[2rem] p-5 shadow-sm border transition-all duration-300 ${isDone ? 'opacity-60 border-slate-100' : 'border-slate-50'}`}>
                <div className="flex gap-4">
                  <div className={`size-14 rounded-2xl flex items-center justify-center shrink-0 ${
                    activeTab === 'weekly' ? 'bg-orange-50 text-orange-500' : 'bg-purple-50 text-purple-500'
                  }`}>
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {mission.category === 'shopping' ? 'local_mall' : mission.category === 'social' ? 'forum' : 'verified_user'}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-slate-800 truncate">{mission.title}</h4>
                      <div className="flex items-center gap-0.5 bg-slate-50 px-2 py-0.5 rounded-lg border border-slate-100">
                        <span className="text-[10px] font-black text-slate-700">+{mission.rewardXp}</span>
                        <span className="text-[8px] font-bold text-slate-400">XP</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 mb-4 leading-relaxed line-clamp-2">{mission.description}</p>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-1.5 bg-slate-50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${activeTab === 'weekly' ? 'bg-primary' : 'bg-purple-500'}`} 
                          style={{ width: `${progressRatio}%` }}
                        ></div>
                      </div>
                      
                      {isDone ? (
                        <div className="bg-green-50 text-green-600 px-3 py-1.5 rounded-xl text-[10px] font-black border border-green-100 flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">done_all</span>
                          انجام شد
                        </div>
                      ) : canClaim ? (
                        <button 
                          onClick={() => handleClaimXP(mission)}
                          className={`shrink-0 text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-md active:scale-95 transition-transform ${
                            activeTab === 'weekly' ? 'bg-primary shadow-orange-500/20' : 'bg-purple-500 shadow-purple-500/20'
                          }`}
                        >
                          دریافت XP
                        </button>
                      ) : (
                        <div className="text-[10px] font-black text-slate-400 px-2.5 py-1 bg-slate-50 rounded-lg">
                          {mission.progress.toLocaleString('fa-IR')} از {mission.total.toLocaleString('fa-IR')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {activeTab === 'monthly' && (
             <div className="bg-white rounded-[2.5rem] p-10 border-2 border-dashed border-slate-100 text-center">
                <div className="size-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                   <span className="material-symbols-outlined text-4xl">rocket_launch</span>
                </div>
                <h4 className="text-sm font-black text-slate-800">چالش ماهانه در حال پیگیری است!</h4>
                <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                  پیشرفت ماهانه شما بر اساس تعداد ماموریت‌های هفتگی که با موفقیت به پایان می‌رسانید محاسبه می‌شود. ماموریت‌های بیشتر، سکه‌های بیشتر!
                </p>
             </div>
          )}

          {activeTab !== 'monthly' && MISSIONS.filter(m => m.period === activeTab).length === 0 && (
            <div className="text-center py-16">
              <span className="material-symbols-outlined text-4xl text-slate-200 mb-2">event_busy</span>
              <p className="text-xs text-slate-400 font-bold">ماموریت فعالی در این بخش وجود ندارد.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MissionsScreen;
