
import React, { useState, useMemo } from 'react';
import { YOGA_POSES } from './constants/poses';
import { PoseCategory, YogaPose } from './types';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PoseCard from './components/PoseCard';
import PoseDetailModal from './components/PoseDetailModal';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPose, setSelectedPose] = useState<YogaPose | null>(null);

  const filteredPoses = useMemo(() => {
    if (!searchQuery) {
      return YOGA_POSES;
    }
    return YOGA_POSES.filter(
      (pose) =>
        pose.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pose.sanskritName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const groupedPoses = useMemo(() => {
    return filteredPoses.reduce((acc, pose) => {
      (acc[pose.category] = acc[pose.category] || []).push(pose);
      return acc;
    }, {} as Record<PoseCategory, YogaPose[]>);
  }, [filteredPoses]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSelectPose = (pose: YogaPose) => {
    setSelectedPose(pose);
  };

  const handleCloseModal = () => {
    setSelectedPose(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-gray-900 text-white font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Header />
        <div className="sticky top-4 z-10 py-2 bg-slate-900/50 backdrop-blur-md rounded-full mb-8">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
        </div>

        <main>
          {Object.entries(groupedPoses).length > 0 ? (
            Object.entries(groupedPoses).map(([category, poses]) => (
              <section key={category} className="mb-12">
                <h2 className="text-2xl font-bold text-cyan-300 border-b-2 border-cyan-300/30 pb-2 mb-6">
                  {category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {poses.map((pose) => (
                    <PoseCard key={pose.sanskritName} pose={pose} onSelect={handleSelectPose} />
                  ))}
                </div>
              </section>
            ))
          ) : (
            <div className="text-center py-16">
              <p className="text-slate-400 text-xl">No poses found matching your search.</p>
            </div>
          )}
        </main>
      </div>
      {selectedPose && <PoseDetailModal pose={selectedPose} onClose={handleCloseModal} />}
    </div>
  );
};

export default App;
