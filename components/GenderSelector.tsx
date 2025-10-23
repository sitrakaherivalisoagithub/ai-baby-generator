
import React from 'react';
import type { Gender } from '../types';
import { BoyIcon, GirlIcon } from './icons';

interface GenderSelectorProps {
  selectedGender: Gender | null;
  onGenderChange: (gender: Gender) => void;
}

const GenderSelector: React.FC<GenderSelectorProps> = ({ selectedGender, onGenderChange }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-medium text-center text-gray-300 mb-4">Select Gender</h3>
      <div className="flex justify-center space-x-4">
        <button
          onClick={() => onGenderChange('Boy')}
          className={`flex items-center justify-center w-32 py-3 px-4 border rounded-lg transition-all duration-300 ${
            selectedGender === 'Boy'
              ? 'bg-blue-500 border-blue-400 text-white shadow-lg'
              : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <BoyIcon className="w-6 h-6 mr-2" />
          <span className="font-semibold">Boy</span>
        </button>
        <button
          onClick={() => onGenderChange('Girl')}
          className={`flex items-center justify-center w-32 py-3 px-4 border rounded-lg transition-all duration-300 ${
            selectedGender === 'Girl'
              ? 'bg-pink-500 border-pink-400 text-white shadow-lg'
              : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
          }`}
        >
          <GirlIcon className="w-6 h-6 mr-2" />
          <span className="font-semibold">Girl</span>
        </button>
      </div>
    </div>
  );
};

export default GenderSelector;
