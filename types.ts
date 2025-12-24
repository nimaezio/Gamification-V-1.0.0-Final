
export interface UserProfile {
  id: string;
  name: string;
  xp: number;
  coins: number;
  spins: number;
  rank: number;
  level: 'bronze' | 'silver' | 'gold' | 'diamond';
  avatar: string;
  streak: number;
  streakClaimedToday: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  rewardXp: number;
  rewardCoins: number;
  progress: number;
  total: number;
  category: 'shopping' | 'social' | 'daily' | 'onboarding';
  period: 'weekly' | 'monthly' | 'one-time';
  isClaimed: boolean;
  isRecurring?: boolean; // برای ماموریت‌هایی مثل ثبت نظر که همیشه فعال هستند
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  image: string;
  type: 'discount' | 'shipping' | 'physical' | 'spin';
  isPopular?: boolean;
}

export interface HistoryEvent {
  id: string;
  type: 'earn' | 'spend' | 'reward';
  title: string;
  subtitle: string;
  value: string;
  timestamp: string;
  icon: string;
}
