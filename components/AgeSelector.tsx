import React from 'react';

interface AgeSelectorProps {
  selectedAge: number;
  onAgeChange: (age: number) => void;
}

const AgeSelector: React.FC<AgeSelectorProps> = ({ selectedAge, onAgeChange }) => {
  return (
    <div className="w-full">
      <h3 className="text-lg font-medium text-center text-gray-300 mb-4">Select Age</h3>
      <div className="flex flex-col items-center space-y-3 max-w-md mx-auto">
        <input
          type="range"
          min="1"
          max="10"
          value={selectedAge}
          onChange={(e) => onAgeChange(parseInt(e.target.value, 10))}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
        <div className="w-full flex justify-between text-xs text-gray-400 px-1">
            <span>1 Year</span>
            <span>10 Years</span>
        </div>
        <div className="mt-2">
            <span className="text-indigo-300 font-semibold text-lg bg-indigo-900/50 px-3 py-1 rounded-full">
              {selectedAge} {selectedAge === 1 ? 'Year' : 'Years'} Old
            </span>
        </div>
      </div>
    </div>
  );
};

export default AgeSelector;
