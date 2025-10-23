import React, { useState, useMemo } from 'react';
import type { Gender, ParentImage } from './types';
import ImageUploader from './components/ImageUploader';
import GenderSelector from './components/GenderSelector';
import AgeSelector from './components/AgeSelector';
import { SparklesIcon } from './components/icons';
import { generateBabyImage } from './services/geminiService';

const App: React.FC = () => {
  const [parent1Image, setParent1Image] = useState<ParentImage | null>(null);
  const [parent2Image, setParent2Image] = useState<ParentImage | null>(null);
  const [gender, setGender] = useState<Gender | null>(null);
  const [age, setAge] = useState<number>(1);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const isReady = useMemo(() => parent1Image && parent2Image && gender, [parent1Image, parent2Image, gender]);

  const handleSubmit = async () => {
    if (!isReady) return;
    
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateBabyImage(parent1Image, parent2Image, gender, age);
      setGeneratedImage(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setParent1Image(null);
    setParent2Image(null);
    setGender(null);
    setAge(1);
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center text-center p-8 bg-gray-800/50 rounded-lg">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500 mb-4"></div>
          <p className="text-xl font-semibold text-gray-200">Generating your future baby...</p>
          <p className="text-gray-400">The AI is blending features. This may take a moment.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center p-8 bg-red-900/50 border border-red-700 rounded-lg">
          <h3 className="text-xl font-bold text-red-300">Generation Failed</h3>
          <p className="text-red-400 mt-2">{error}</p>
          <button onClick={handleReset} className="mt-4 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
            Try Again
          </button>
        </div>
      );
    }

    if (generatedImage) {
      return (
        <div className="text-center p-4 bg-gray-800/50 rounded-lg">
          <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">Meet Your Future Baby!</h3>
          <img src={generatedImage} alt="Generated baby" className="w-full max-w-md mx-auto rounded-lg shadow-2xl" />
          <button onClick={handleReset} className="mt-6 px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors">
            Start Over
          </button>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            AI Baby Generator
          </h1>
          <p className="mt-2 text-lg text-gray-400">See what your future child could look like with AI.</p>
        </header>

        <main className="space-y-8">
          { !generatedImage && !isLoading && !error && (
            <div className="bg-gray-800/50 p-6 rounded-xl shadow-lg space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ImageUploader id="parent1" label="Parent 1" image={parent1Image} onImageUpload={setParent1Image} />
                <ImageUploader id="parent2" label="Parent 2" image={parent2Image} onImageUpload={setParent2Image} />
              </div>
              <GenderSelector selectedGender={gender} onGenderChange={setGender} />
              <AgeSelector selectedAge={age} onAgeChange={setAge} />
              <div className="text-center pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={!isReady || isLoading}
                  className="inline-flex items-center justify-center px-12 py-4 border border-transparent text-lg font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300 transform hover:scale-105"
                >
                  <SparklesIcon className="w-6 h-6 mr-3" />
                  Generate
                </button>
              </div>
            </div>
          )}
          
          <div className="mt-8">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;