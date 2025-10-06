import { useEffect, useState } from 'react';

interface MouseFollowerProps {
  isDark: boolean;
}

export function MouseFollower({ isDark }: MouseFollowerProps) {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const lightGradient = `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, 
    rgba(34, 197, 94, 0.15) 0%, 
    rgba(59, 130, 246, 0.1) 40%, 
    rgba(16, 185, 129, 0.08) 60%, 
    transparent 100%)`;

  const darkGradient = `radial-gradient(800px circle at ${mousePosition.x}% ${mousePosition.y}%, 
    rgba(34, 197, 94, 0.2) 0%, 
    rgba(59, 130, 246, 0.15) 30%, 
    rgba(16, 185, 129, 0.1) 50%, 
    rgba(6, 182, 212, 0.05) 70%, 
    transparent 100%)`;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        background: isDark ? darkGradient : lightGradient,
        transition: 'background 0.2s ease-out',
      }}
    />
  );
}