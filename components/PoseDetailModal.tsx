import React, { useState, useEffect } from 'react';
import { YogaPose } from '../types';
import { generatePoseDescription, generatePoseImage } from '../services/geminiService';
import CloseIcon from './icons/CloseIcon';
import Spinner from './Spinner';

interface PoseDetailModalProps {
  pose: YogaPose;
  onClose: () => void;
}

const PoseDetailModal: React.FC<PoseDetailModalProps> = ({ pose, onClose }) => {
  const [description, setDescription] = useState('');
  const [isDescLoading, setIsDescLoading] = useState(true);
  const [descError, setDescError] = useState<string | null>(null);

  const [imageUrl, setImageUrl] = useState('');
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [imageError, setImageError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDescription = async () => {
      setIsDescLoading(true);
      setDescError(null);
      try {
        const desc = await generatePoseDescription(pose.englishName);
        setDescription(desc);
      } catch (err) {
        setDescError('Failed to fetch instructions.');
        console.error(err);
      } finally {
        setIsDescLoading(false);
      }
    };

    const fetchImage = async () => {
      setIsImageLoading(true);
      setImageError(null);
      try {
        const img = await generatePoseImage(pose.englishName);
        setImageUrl(img);
      } catch (err) {
        setImageError('Failed to generate image.');
        console.error(err);
      } finally {
        setIsImageLoading(false);
      }
    };

    fetchDescription();
    fetchImage();
  }, [pose]);

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-slate-800 rounded-xl shadow-2xl shadow-indigo-500/20 w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden animate-slideInUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full md:w-1/2 h-64 md:h-auto bg-slate-900 flex justify-center items-center overflow-hidden">
          {isImageLoading ? (
            <div className="flex flex-col items-center">
              <Spinner />
              <p className="mt-2 text-slate-500 text-sm">Generating image...</p>
            </div>
          ) : imageError ? (
            <div className="text-center p-4 text-red-400">
              <p>{imageError}</p>
            </div>
          ) : (
            <img src={imageUrl} alt={pose.englishName} className="w-full h-full object-cover" />
          )}
        </div>


        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start mb-4">
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-200">
                    {pose.englishName}
                </h2>
                <p className="text-slate-400 italic">{pose.sanskritName}</p>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors p-1 rounded-full hover:bg-slate-700"
              aria-label="Close"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
          
          <div className="flex-grow text-slate-300 leading-relaxed pr-2">
            {isDescLoading ? (
              <div className="flex flex-col items-center justify-center h-full">
                <Spinner />
                <p className="mt-4 text-slate-400">Generating instructions...</p>
              </div>
            ) : descError ? (
              <div className="text-red-400 bg-red-900/50 p-4 rounded-lg">{descError}</div>
            ) : (
              <p className="whitespace-pre-wrap">{description}</p>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out forwards; }
        .animate-slideInUp { animation: slideInUp 0.4s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default PoseDetailModal;
