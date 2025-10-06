import { Button } from './ui/button';
import { Menu, X, Moon, Sun } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
  onMenuToggle: () => void;
}

export function Header({ isDark, onThemeToggle, onMenuToggle }: HeaderProps) {
  return (
    <header className="relative p-8 text-center backdrop-blur-lg bg-white/10 border-b border-white/20 dark:bg-black/20">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-400/30">
          <img 
            src="https://raw.githubusercontent.com/parsasoorme1387/parsian/main/logo.png" 
            alt="لوگوی پارسیان"
            className="w-9 h-9 rounded-lg"
          />
        </div>
        <div className="text-center md:text-right">
          <h1 className="mb-2">کیت هوشمند سازی پارسیان</h1>
          <p className="opacity-80">مدیریت هوشمند وسایل خانه</p>
        </div>
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onThemeToggle}
        className="absolute top-5 left-5 bg-white/80 dark:bg-black/50 border-white/30"
      >
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onMenuToggle}
        className="absolute top-5 right-5 bg-white/80 dark:bg-black/50 border-white/30"
      >
        <Menu className="h-5 w-5" />
      </Button>
    </header>
  );
}