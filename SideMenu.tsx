import { Button } from './ui/button';
import { X, Home, Download } from 'lucide-react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Menu */}
      <div className={`fixed top-0 right-0 h-full w-72 bg-white/85 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl z-50 transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="pt-20 px-6">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-black/10 dark:border-white/10">
            <h3>منو</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <nav className="space-y-2">
            <a 
              href="http://192.168.4.1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg hover:bg-cyan-400/10 transition-colors border-b border-black/5 dark:border-white/5"
            >
              <Home className="h-5 w-5 text-cyan-500" />
              <span>کنترل پنل</span>
            </a>
            
            <a 
              href="https://i.diawi.com/jYurYF" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-lg hover:bg-cyan-400/10 transition-colors border-b border-black/5 dark:border-white/5"
            >
              <Download className="h-5 w-5 text-pink-500" />
              <span>دانلود نرم‌افزار</span>
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}