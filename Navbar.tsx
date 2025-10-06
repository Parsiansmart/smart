import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Moon, Sun, Wifi, Smartphone, Cpu } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onThemeToggle: () => void;
}

export function Navbar({ isDark, onThemeToggle }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 dark:bg-black/20 backdrop-blur-xl border-b border-white/20 dark:border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg">پارسیان</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#home" className="hover:text-blue-500 transition-colors">خانه</a>
            <a href="#features" className="hover:text-blue-500 transition-colors">امکانات</a>
            <a href="#protocols" className="hover:text-blue-500 transition-colors">پروتکل‌ها</a>
            <a href="#contact" className="hover:text-blue-500 transition-colors">تماس</a>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="w-9 h-9"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-9 h-9"
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <div className="flex flex-col gap-3">
              <a href="#home" className="py-2 hover:text-blue-500 transition-colors">خانه</a>
              <a href="#features" className="py-2 hover:text-blue-500 transition-colors">امکانات</a>
              <a href="#protocols" className="py-2 hover:text-blue-500 transition-colors">پروتکل‌ها</a>
              <a href="#contact" className="py-2 hover:text-blue-500 transition-colors">تماس</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}