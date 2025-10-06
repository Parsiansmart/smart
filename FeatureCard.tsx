import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  iconBgClass: string;
  onClick?: () => void;
  href?: string;
}

export function FeatureCard({ title, description, icon: Icon, iconBgClass, onClick, href }: FeatureCardProps) {
  const content = (
    <div className="bg-white/20 dark:bg-black/30 backdrop-blur-lg border border-white/30 dark:border-white/10 rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/20">
      <div className={`w-20 h-20 rounded-xl mx-auto mb-6 flex items-center justify-center shadow-lg ${iconBgClass}`}>
        <Icon className="h-9 w-9 text-white" />
      </div>
      <h3 className="mb-3">{title}</h3>
      <p className="opacity-80">{description}</p>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }

  return (
    <div onClick={onClick}>
      {content}
    </div>
  );
}