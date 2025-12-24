
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserProfile, HistoryEvent } from '../../types';
import { GoogleGenAI } from "@google/genai";
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  updateBalance: (xp: number, coins: number, spins?: number) => void;
  addHistory: (event: Omit<HistoryEvent, 'id'>) => void;
  checkInStreak: () => void;
}

type RewardType = 'COINS' | 'DISCOUNT' | 'RAFFLE';

interface WinResult {
  type: RewardType;
  value: string;
  amount: number;
  icon: string;
  color: string;
}

const STREAK_REWARDS_DATA = [
  { xp: 5, coins: 0 },
  { xp: 5, coins: 0 },
  { xp: 5, coins: 0 },
  { xp: 10, coins: 0 },
  { xp: 15, coins: 0 },
  { xp: 20, coins: 0 },
  { xp: 25, coins: 5 }
];

const GameCenterScreen: React.FC<Props> = ({ user, updateBalance, addHistory, checkInStreak }) => {
  const navigate = useNavigate();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [aiTip, setAiTip] = useState<string>("در حال دریافت پیشنهاد هوشمند...");
  const [showWinModal, setShowWinModal] = useState(false);
  const [winResult, setWinResult] = useState<WinResult | null>(null);

  useEffect(() => {
    const fetchAiTip = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: `کاربر دارای ${user.xp} امتیاز تجربه و ${user.coins} سکه است. سطح او ${user.level} است. یک نکته کوتاه و انگیزشی (حداکثر ۲۰ کلمه) به زبان فارسی برای استفاده بهتر از جوایز و ارتقا به رتبه بالاتر بنویس.`,
        });
        setAiTip(response.text || "امروز روز شانس توست، ماموریت‌ها را چک کن!");
      } catch (e) {
        setAiTip("با انجام ماموریت‌های روزانه، سریع‌تر به سطح الماس برسید!");
      }
    };
    fetchAiTip();
  }, [user.xp, user.coins, user.level]);

  const handleSpin = () => {
    if (isSpinning) return;

    if (user.spins <= 0) {
      navigate('/rewards');
      return;
    }
    
    setIsSpinning(true);
    const spinDegrees = 1800 + Math.random() * 360;
    const newRotation = rotation + spinDegrees;
    setRotation(newRotation);

    updateBalance(0, 0, -1);

    setTimeout(() => {
      setIsSpinning(false);
      
      const rand = Math.random();
      let result: WinResult;

      if (rand < 0.5) { 
        const amount = Math.floor(Math.random() * 150) + 50;
        result = {
          type: 'COINS',
          value: `${amount} سکه هدیه`,
          amount: amount,
          icon: 'monetization_on',
          color: 'text-yellow-500'
        };
        updateBalance(0, amount, 0);
        addHistory({
          type: 'earn',
          title: 'برد در گردونه: سکه',
          subtitle: `استفاده از ۱ شانس`,
          value: `+ ${amount} سکه`,
          timestamp: 'الان',
          icon: 'casino'
        });
      } else if (rand < 0.8) { 
        result = {
          type: 'DISCOUNT',
          value: 'کد تخفیف ۳۰٪ خرید بعدی',
          amount: 0,
          icon: 'local_offer',
          color: 'text-blue-500'
        };
        addHistory({
          type: 'reward',
          title: 'برد در گردونه: کد تخفیف',
          subtitle: 'کد: LUCKY30',
          value: '۳۰٪ تخفیف',
          timestamp: 'الان',
          icon: 'confirmation_number'
        });
      } else { 
        result = {
          type: 'RAFFLE',
          value: '۱ امتیاز شرکت در قرعه‌کشی مرسدس بنز',
          amount: 0,
          icon: 'confirmation_number',
          color: 'text-purple-500'
        };
        addHistory({
          type: 'earn',
          title: 'برد در گردونه: شانس قرعه‌کشی',
          subtitle: 'قرعه کشی بزرگ ماهانه',
          value: '+۱ امتیاز',
          timestamp: 'الان',
          icon: 'star'
        });
      }

      setWinResult(result);
      setShowWinModal(true);
      
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });

    }, 4000);
  };

  const handleStreakAction = () => {
    if (!user.streakClaimedToday) {
      checkInStreak();
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.9 }
      });
    }
  };

  const wheelGradient = "conic-gradient(" +
    "#3B82F6 0% 10%, #EAB308 10% 20%, #EF4444 20% 30%, #8B5CF6 30% 40%, #10B981 40% 50%, " +
    "#F97316 50% 60%, #EC4899 60% 70%, #6366F1 70% 80%, #14B8A6 80% 90%, #F43F5E 90% 100%" +
    ")";

  // منطق نمایش چرخه ۷ روزه
  const currentStreakCount = user.streak;
  const isClaimedToday = user.streakClaimedToday;
  const cycleDayIndex = isClaimedToday ? (currentStreakCount - 1) % 7 : currentStreakCount % 7;

  return (
    <div className="pb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="sticky top-0 z-30 flex items-center bg-white/95 backdrop-blur-md p-4 pb-3 justify-between border-b border-slate-100 shadow-sm">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 transition-colors cursor-pointer text-slate-600">
          <span className="material-symbols-outlined">notifications</span>
        </div>
        <h2 className="text-slate-900 text-lg font-bold leading-tight flex-1 text-center">داشبورد امتیازات</h2>
        <div className="flex items-center justify-end">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border border-primary/20">
             <img src={user.avatar} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      <div className="px-4 pt-4 pb-2 w-full max-w-md mx-auto">
        <div className="flex gap-3 mb-4">
          <div className="flex-1 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-soft border border-slate-100 transition-transform active:scale-95">
            <div className="size-10 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">سکه‌ها</div>
              <div className="text-lg font-black text-slate-800">{user.coins.toLocaleString('fa-IR')}</div>
            </div>
          </div>
          <div className="flex-1 bg-white rounded-2xl p-4 flex items-center gap-3 shadow-soft border border-slate-100 transition-transform active:scale-95">
            <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            </div>
            <div>
              <div className="text-[10px] text-slate-400 font-bold uppercase">تجربه (XP)</div>
              <div className="text-lg font-black text-slate-800">{user.xp.toLocaleString('fa-IR')}</div>
            </div>
          </div>
        </div>

        {/* Daily Streak Section */}
        <div className="mb-4 bg-white rounded-3xl p-5 shadow-soft border border-slate-100 overflow-hidden relative group">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <div className={`size-10 rounded-2xl flex items-center justify-center transition-all duration-500 ${user.streakClaimedToday ? 'bg-orange-500 text-white rotate-12 scale-110 shadow-glow' : 'bg-slate-100 text-slate-400'}`}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-800">استریک {user.streak.toLocaleString('fa-IR')} روزه</h3>
                <p className="text-[10px] text-slate-400 font-bold">
                  {user.streakClaimedToday ? 'امتیاز امروز با موفقیت دریافت شد' : 'جایزه امروزت رو دریافت کن!'}
                </p>
              </div>
            </div>
            {!user.streakClaimedToday ? (
              <button 
                onClick={handleStreakAction}
                className="bg-primary text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-lg animate-pulse hover:scale-105 active:scale-95 transition-all"
              >
                ثبت حضور
              </button>
            ) : (
              <div className="bg-green-50 text-green-600 px-3 py-1.5 rounded-xl border border-green-100 flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">verified</span>
                <span className="text-[9px] font-black">امروز ثبت شد</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center gap-1.5">
            {STREAK_REWARDS_DATA.map((reward, idx) => {
              const isPastCycleDay = idx < cycleDayIndex;
              const isCurrentCycleDay = idx === cycleDayIndex;
              const isChecked = isPastCycleDay || (isCurrentCycleDay && isClaimedToday);
              
              const dayLabel = `روز ${(idx + 1).toLocaleString('fa-IR')}`;
              const xpText = `${reward.xp.toLocaleString('fa-IR')} XP`;

              return (
                <div key={idx} className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`w-full aspect-square rounded-xl flex flex-col items-center justify-center border transition-all duration-500 relative overflow-hidden ${
                    isChecked 
                      ? 'bg-orange-100 border-orange-200 text-orange-600' 
                      : isCurrentCycleDay && !isClaimedToday
                        ? 'bg-white border-primary border-2 shadow-inner text-primary' 
                        : 'bg-slate-50 border-slate-100 text-slate-400'
                  }`}>
                    {/* نشان تیک کوچک در وسط پایین برای روزهای تکمیل شده */}
                    {isChecked && (
                      <div className="absolute bottom-0.5 inset-x-0 flex justify-center">
                        <span className="material-symbols-outlined text-[10px] font-black bg-orange-500 text-white rounded-full p-0.5 scale-75">check</span>
                      </div>
                    )}

                    <span className={`text-[8px] font-black leading-none ${isChecked ? 'mb-2' : 'mb-0.5'}`}>{xpText}</span>
                    {reward.coins > 0 && (
                      <div className={`flex items-center gap-0.5 mt-0.5 ${isChecked ? 'text-orange-500 mb-1' : 'text-amber-500'}`}>
                         <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>monetization_on</span>
                         <span className="text-[7px] font-black">{reward.coins.toLocaleString('fa-IR')}</span>
                      </div>
                    )}
                  </div>
                  <span className={`text-[8px] font-black ${isCurrentCycleDay ? 'text-primary' : 'text-slate-400'}`}>
                    {dayLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Assistant Banner */}
        <div className="mb-4 bg-indigo-600 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <span className="material-symbols-outlined text-6xl">psychology</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
               <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-full uppercase">پیشنهاد هوشمند</span>
               <div className="size-1.5 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <p className="text-xs font-medium leading-relaxed italic">"{aiTip}"</p>
          </div>
        </div>

        {/* Rank Card */}
        <div className="relative w-full rounded-3xl overflow-hidden shadow-lg bg-gradient-to-br from-[#1a2632] to-[#0f172a] text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
          <div className="relative p-6 flex flex-col items-center z-10">
            <div className="w-full flex justify-between items-center mb-4">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-medium">رتبه فعلی</span>
                <h1 className="text-2xl font-black text-white flex items-center gap-2">
                  <span className="text-amber-400 material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
                  {user.level === 'gold' ? 'طلایی' : 'برنزی'}
                </h1>
              </div>
              <div className="px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-xs font-bold text-amber-300">
                سطح {Math.floor(user.xp / 500)}
              </div>
            </div>
            <div className="w-full mb-2">
              <div className="flex justify-between text-xs font-medium text-slate-300 mb-2">
                <span>{user.xp} XP</span>
                <span className="text-slate-500">تا الماس: ۳۰۰۰ XP</span>
              </div>
              <div className="relative w-full h-4 bg-slate-700/50 rounded-full overflow-hidden p-[2px]">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full shadow-[0_0_10px_rgba(255,96,10,0.5)] transition-all duration-1000" 
                  style={{ width: `${Math.min(100, (user.xp / 3000) * 100)}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 text-center">با ارتقا به سطح الماس، ۵ درصد تخفیف همیشگی بگیرید!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wheel of Fortune */}
      <div className="w-full max-w-md mx-auto px-4 mt-4 relative">
        <div className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-r from-[#FF600A] to-[#FF8C42] shadow-lg shadow-orange-500/30">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative p-5 flex items-center justify-between">
            <div className="flex-1 pr-2 z-10 text-white flex flex-col items-start">
              <h3 className="text-xl font-black mb-1 leading-tight">گردونه شانس</h3>
              <p className="text-orange-50 text-xs font-medium mb-4 opacity-90 leading-relaxed max-w-[150px]">
                پاداش‌های هیجان‌انگیز: کد تخفیف، سکه و شانس قرعه‌کشی!
              </p>
              <div className="flex flex-col items-center">
                <button 
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className="bg-white text-[#FF600A] hover:bg-orange-50 active:scale-95 text-sm font-black px-10 py-3 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-80"
                >
                  <span>{isSpinning ? 'در حال چرخش...' : 'بچرخون!'}</span>
                </button>
                <div className="mt-2 bg-black/20 px-3 py-1 rounded-full text-[10px] font-black backdrop-blur-sm">
                  تعداد شانس: {user.spins.toLocaleString('fa-IR')}
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-32 h-32 flex items-center justify-center">
              <div 
                className="relative w-28 h-28 rounded-full border-4 border-white bg-white shadow-2xl overflow-hidden spin-wheel"
                style={{ 
                  transform: `rotate(${rotation}deg)`,
                  backgroundImage: wheelGradient
                }}
              >
                {[...Array(10)].map((_, i) => (
                  <div 
                    key={i} 
                    className="absolute top-0 left-1/2 w-[2px] h-1/2 bg-white/30 origin-bottom -translate-x-1/2" 
                    style={{ transform: `rotate(${i * 36}deg)` }}
                  ></div>
                ))}
                <div className="absolute inset-0 m-auto w-8 h-8 bg-white rounded-full shadow-md z-10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-sm">star</span>
                </div>
              </div>
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-20">
                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[12px] border-t-slate-800"></div>
              </div>
            </div>
          </div>
        </div>

        {showWinModal && winResult && (
          <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-xs rounded-[2.5rem] p-8 shadow-2xl text-center relative overflow-hidden animate-in zoom-in duration-300">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-primary/10 to-transparent -z-10"></div>
              
              <div className={`size-20 mx-auto rounded-3xl bg-slate-50 flex items-center justify-center mb-6 shadow-inner ${winResult.color}`}>
                <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {winResult.icon}
                </span>
              </div>
              
              <h4 className="text-xl font-black text-slate-800 mb-2">تبریک! برنده شدی</h4>
              <p className="text-sm font-bold text-slate-500 mb-8 leading-relaxed">
                {winResult.value}
              </p>
              
              <button 
                onClick={() => setShowWinModal(false)}
                className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl shadow-xl active:scale-95 transition-transform"
              >
                هورا! دریافت جایزه
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="w-full max-w-md mx-auto px-4 mt-6">
        <div className="grid grid-cols-2 gap-3">
          <Link to="/missions" className="bg-white p-4 rounded-2xl shadow-soft border border-slate-50 flex items-center gap-3 active:scale-95 transition-transform">
            <div className="size-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <span className="material-symbols-outlined">task_alt</span>
            </div>
            <span className="text-sm font-bold text-slate-800">ماموریت‌ها</span>
          </Link>
          <Link to="/rewards" className="bg-white p-4 rounded-2xl shadow-soft border border-slate-50 flex items-center gap-3 active:scale-95 transition-transform">
            <div className="size-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
              <span className="material-symbols-outlined">redeem</span>
            </div>
            <span className="text-sm font-bold text-slate-800">فروشگاه جوایز</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default GameCenterScreen;
