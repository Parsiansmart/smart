import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { ProtocolsSection } from './components/ProtocolsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MouseFollower } from './components/MouseFollower';

export default function App() {
  const [isDark, setIsDark] = useState(false);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'gradient-bg-dark' : 'gradient-bg-light'} relative overflow-hidden`}>
      <MouseFollower isDark={isDark} />
      <div className="relative z-10">
        <Navbar isDark={isDark} onThemeToggle={toggleTheme} />
        
        <main>
          <HeroSection />
          <FeaturesSection />
          <ProtocolsSection />
          <ContactSection />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}