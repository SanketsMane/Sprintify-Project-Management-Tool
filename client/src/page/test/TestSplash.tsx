import { useState } from 'react';
import SplashScreen from '../../components/splash-screen/SplashScreen';

const TestSplash = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  const resetSplash = () => {
    setShowSplash(true);
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} duration={5000} />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Splash Screen Test Complete!</h1>
        <p className="text-gray-600 mb-4">The splash screen has finished.</p>
        <button 
          onClick={resetSplash}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Show Splash Again
        </button>
      </div>
    </div>
  );
};

export default TestSplash;