
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavigationBar: React.FC = () => {
  const location = useLocation();

  const getActive = (path: string) => {
    return location.pathname === path ? 'text-primary' : 'text-gray-400';
  };

  const navItems = [
    { path: '/', label: 'خانه', icon: 'stadia_controller' },
    { path: '/leaderboard', label: 'لیدربورد', icon: 'leaderboard' },
    { path: '/missions', label: 'ماموریت', icon: 'assignment_turned_in' },
    { path: '/rewards', label: 'جوایز', icon: 'redeem' },
    { path: '/history', label: 'تاریخچه', icon: 'history' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-3 pb-safe z-[100] shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${getActive(item.path)}`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default NavigationBar;
