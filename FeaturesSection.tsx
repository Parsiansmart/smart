import { Button } from './ui/button';
import { Card } from './ui/card';
import { Home, Smartphone, Settings, Wifi, Shield, Zap, Monitor, Cloud } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Home,
      title: 'کنترل پنل ESP32',
      description: 'دسترسی مستقیم به کنترل پنل ESP32 برای مدیریت دستگاه‌های هوشمند',
      color: 'from-blue-500 to-cyan-500',
      action: () => window.open('http://192.168.4.1', '_blank')
    },
    {
      icon: Smartphone,
      title: 'اپلیکیشن موبایل',
      description: 'نرم‌افزار موبایل برای کنترل راحت و سریع از هر مکان',
      color: 'from-emerald-500 to-teal-500',
      action: () => window.open('https://i.diawi.com/jYurYF', '_blank')
    },
    {
      icon: Settings,
      title: 'تنظیمات پیشرفته',
      description: 'امکان تنظیمات دقیق و شخصی‌سازی کامل سیستم',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Wifi,
      title: 'اتصال بی‌سیم',
      description: 'پشتیبانی از انواع پروتکل‌های ارتباطی مدرن',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Shield,
      title: 'امنیت بالا',
      description: 'رمزگذاری پیشرفته و حفاظت از اطلاعات شخصی',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Cloud,
      title: 'ذخیره ابری',
      description: 'پشتیبان‌گیری خودکار و دسترسی از همه جا',
      color: 'from-teal-500 to-blue-500'
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50/50 dark:bg-gray-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm">امکانات پیشرفته</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            همه چیز در یک نگاه
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            پارسیان تمام ابزارهای مورد نیاز برای هوشمندسازی خانه شما را فراهم می‌کند
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm hover-lift"
              onClick={feature.action}
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                {feature.description}
              </p>
              
              {feature.action && (
                <Button variant="ghost" className="text-blue-600 dark:text-blue-400 p-0 h-auto font-semibold">
                  ادامه →
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}