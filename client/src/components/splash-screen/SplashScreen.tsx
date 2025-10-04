import React, { useEffect, useState } from 'react';
import './SplashScreen.css';

interface SplashScreenProps {
  onComplete: () => void;
  duration?: number;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    console.log('SplashScreen mounted, showing splash for', duration, 'ms');
    
    // Trigger animations after component mounts
    setTimeout(() => {
      console.log('Starting animations');
      setAnimate(true);
    }, 100);
    
    const timer = setTimeout(() => {
      console.log('Hiding splash screen');
      setIsVisible(false);
      setTimeout(() => {
        console.log('Calling onComplete');
        onComplete();
      }, 500); // Additional delay for exit animation
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete, duration]);

  console.log('SplashScreen render - isVisible:', isVisible, 'animate:', animate);

  if (!isVisible) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #3b82f6 50%, #2563eb 100%)',
        opacity: animate ? 1 : 0,
        transition: 'opacity 0.5s ease-in-out'
      }}
    >
      <div className="flex flex-col items-center space-y-8">
        {/* Logo Animation */}
        <div className="relative">
          <div 
            className="w-32 h-32 flex items-center justify-center"
            style={{
              transform: animate ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(-180deg)',
              transition: 'transform 1s ease-out'
            }}
          >
            <img 
              src="/sprintify-logo.svg" 
              alt="Sprintify Logo" 
              className="w-full h-full"
              style={{ filter: 'drop-shadow(0 10px 25px rgba(0,0,0,0.3))' }}
              onError={(e) => {
                console.log('Logo failed to load, showing fallback');
                // Create a fallback icon
                const fallback = document.createElement('div');
                fallback.style.cssText = `
                  width: 128px; 
                  height: 128px; 
                  background: white; 
                  border-radius: 50%; 
                  display: flex; 
                  align-items: center; 
                  justify-content: center; 
                  font-size: 48px; 
                  font-weight: bold; 
                  color: #3b82f6;
                `;
                fallback.textContent = 'S';
                e.currentTarget.parentNode?.appendChild(fallback);
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Brand Name */}
        <div 
          className="text-center"
          style={{
            transform: animate ? 'translateY(0)' : 'translateY(32px)',
            opacity: animate ? 1 : 0,
            transition: 'transform 0.8s ease-out 0.5s, opacity 0.8s ease-out 0.5s'
          }}
        >
          <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
            Sprintify
          </h1>
          <p className="text-xl text-blue-100 font-medium">
            Accelerate Your Projects
          </p>
        </div>

        {/* Loading Bar */}
        <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full"
            style={{
              width: animate ? '100%' : '0%',
              transition: 'width 1.5s ease-in-out 1s'
            }}
          />
        </div>

        {/* Version Text */}
        <p 
          className="absolute bottom-8 text-blue-200 text-sm font-medium"
          style={{
            opacity: animate ? 1 : 0,
            transition: 'opacity 0.5s ease-out 1.5s'
          }}
        >
          v1.0.0 - Project Management Platform
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;