
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import GameCenterScreen from './components/screens/GameCenter';
import LeaderboardScreen from './components/screens/Leaderboard';
import MissionsScreen from './components/screens/Missions';
import RewardsScreen from './components/screens/Rewards';
import HistoryScreen from './components/screens/History';
import { UserProfile, HistoryEvent } from './types';

const INITIAL_USER: UserProfile = {
  id: 'me',
  name: 'امیرعلی',
  xp: 1450,
  coins: 2450,
  spins: 2, // شروع با ۲ شانس رایگان
  rank: 12,
  level: 'gold',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amir',
  streak: 5,
  streakClaimedToday: false
};

const STREAK_REWARDS = [
  { xp: 5, coins: 0 },
  { xp: 5, coins: 0 },
  { xp: 5, coins: 0 },
  { xp: 10, coins: 0 },
  { xp: 15, coins: 0 },
  { xp: 20, coins: 0 },
  { xp: 25, coins: 5 }
];

const INITIAL_HISTORY: HistoryEvent[] = [
  {
    id: 'e1',
    type: 'earn',
    title: 'خرید سوپرمارکتی',
    subtitle: 'سفارش #۴۸۲۹۲۰ • ۱۲:۳۰ ب.ظ',
    value: '+ ۱۵۰ سکه',
    timestamp: 'امروز',
    icon: 'shopping_cart'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [history, setHistory] = useState<HistoryEvent[]>(INITIAL_HISTORY);

  const addHistory = (event: Omit<HistoryEvent, 'id'>) => {
    const newEvent = { ...event, id: Date.now().toString() };
    setHistory(prev => [newEvent, ...prev]);
  };

  const updateBalance = (xpDiff: number, coinDiff: number, spinsDiff: number = 0) => {
    setUser(prev => ({
      ...prev,
      xp: Math.max(0, prev.xp + xpDiff),
      coins: Math.max(0, prev.coins + coinDiff),
      spins: Math.max(0, prev.spins + spinsDiff)
    }));
  };

  const checkInStreak = () => {
    if (user.streakClaimedToday) return;
    
    // چرخه ۷ روزه (۰ تا ۶)
    const dayIndex = user.streak % 7;
    const reward = STREAK_REWARDS[dayIndex];

    setUser(prev => ({
      ...prev,
      streak: prev.streak + 1,
      streakClaimedToday: true,
      xp: prev.xp + reward.xp,
      coins: prev.coins + reward.coins
    }));

    addHistory({
      type: 'earn',
      title: 'امتیاز روزانه (استریک)',
      subtitle: `روز ${(dayIndex + 1).toLocaleString('fa-IR')} از چرخه هفتگی`,
      value: `+${reward.xp.toLocaleString('fa-IR')} XP${reward.coins > 0 ? ` & ${reward.coins.toLocaleString('fa-IR')} سکه` : ''}`,
      timestamp: 'الان',
      icon: 'local_fire_department'
    });
  };

  return (
    <HashRouter>
      <div className="font-display bg-background-light text-text-main min-h-screen pb-20 overflow-x-hidden">
        <Routes>
          <Route path="/" element={<GameCenterScreen user={user} updateBalance={updateBalance} addHistory={addHistory} checkInStreak={checkInStreak} />} />
          <Route path="/leaderboard" element={<LeaderboardScreen user={user} />} />
          <Route path="/missions" element={<MissionsScreen user={user} updateBalance={updateBalance} addHistory={addHistory} />} />
          <Route path="/rewards" element={<RewardsScreen user={user} updateBalance={updateBalance} addHistory={addHistory} />} />
          <Route path="/history" element={<HistoryScreen user={user} history={history} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <NavigationBar />
      </div>
    </HashRouter>
  );
};

export default App;
