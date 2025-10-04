import { useState } from "react";
import AppRoutes from "./routes";
import SplashScreen from "./components/splash-screen/SplashScreen";

function App() {
  const [showSplash, setShowSplash] = useState(() => {
    // Check if we should skip splash (for development, you can set this to false)
    const skipSplash = new URLSearchParams(window.location.search).has('skip-splash');
    return !skipSplash;
  });

  const handleSplashComplete = () => {
    console.log('Splash completed, showing main app');
    setShowSplash(false);
  };

  console.log('App render - showSplash:', showSplash);

  // Show splash screen if enabled
  if (showSplash) {
    console.log('Rendering SplashScreen component');
    return <SplashScreen onComplete={handleSplashComplete} duration={3000} />;
  }

  console.log('Rendering AppRoutes');
  return <AppRoutes />;
}

export default App;
