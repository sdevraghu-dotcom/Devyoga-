
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8 md:py-12">
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-300 drop-shadow-[0_0_10px_rgba(79,70,229,0.5)]">
        DevYoga
      </h1>
      <p className="mt-2 text-lg text-slate-400">Your Holographic AI Yoga Trainer</p>
    </header>
  );
};

export default Header;
