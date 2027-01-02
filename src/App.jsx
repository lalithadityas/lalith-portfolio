import { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import StatsDivider from './components/common/StatsDivider';
import About from './components/sections/About';
import Journey from './components/sections/Journey';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import CurrentlyTicker from './components/common/CurrentlyTicker';
import Hackathons from './components/sections/Hackathons';
import Coding from './components/sections/Coding';
import Certifications from './components/sections/Certifications';
import BeyondCode from './components/sections/BeyondCode';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import CustomCursor from './components/layout/CustomCursor';
import GoogleIntro from './components/GoogleIntro/GoogleIntro';
import HelloIntro from './components/HelloIntro/HelloIntro';

// Switch startup intro anytime without deleting either component:
//   'hello'  → Apple MacBook "hello" startup intro
//   'google' → Google Search intro (preserved intact)
//   'none'   → Skip intro and open straight into Hero
const INTRO_MODE = 'hello';

function AppContent() {
  const [showIntro, setShowIntro] = useState(INTRO_MODE !== 'none');
  const [introComplete, setIntroComplete] = useState(INTRO_MODE === 'none');

  const handleIntroExitStart = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (!showIntro) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showIntro]);

  return (
    <div className="relative min-h-screen bg-[#111111] text-[#111111]">
      {showIntro && INTRO_MODE === 'hello' && (
        <HelloIntro onExitStart={handleIntroExitStart} onComplete={handleIntroComplete} />
      )}
      {showIntro && INTRO_MODE === 'google' && <GoogleIntro onComplete={handleIntroComplete} />}

      {introComplete && <Navbar />}
      {!showIntro && <CustomCursor />}

      <main className="relative z-10 bg-[#111111]">
        <Hero introComplete={introComplete} />
        <StatsDivider />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <CurrentlyTicker />
        <Education />
        <Hackathons />
        <Coding />
        <Certifications />
        <BeyondCode />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
