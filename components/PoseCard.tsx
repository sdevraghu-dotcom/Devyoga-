import React from 'react';
import { YogaPose } from '../types';

interface PoseCardProps {
  pose: YogaPose;
  onSelect: (pose: YogaPose) => void;
}

const PoseCard: React.FC<PoseCardProps> = ({ pose, onSelect }) => {
  return (
    <div
      className="group relative rounded-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-300 ease-in-out shadow-lg hover:shadow-2xl hover:shadow-indigo-500/30 bg-slate-800/80 border border-slate-700 h-48 flex flex-col justify-center items-center p-4 text-center overflow-hidden"
      onClick={() => onSelect(pose)}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10">
          <h3 className="text-white font-bold text-lg">{pose.englishName}</h3>
          <p className="text-slate-300 text-sm italic mt-1">{pose.sanskritName}</p>
      </div>
    </div>
  );
};

export default PoseCard;
