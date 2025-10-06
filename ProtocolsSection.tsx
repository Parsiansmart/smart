import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Wifi, Globe, Radio, Bluetooth, Network, Zap } from 'lucide-react';

export function ProtocolsSection() {
  const protocols = [
    {
      name: 'MQTT',
      description: 'پروتکل سبک و قدرتمند برای ارتباط دستگاه‌های IoT با کیفیت بالا',
      icon: Radio,
      color: 'from-green-500 to-emerald-600',
      features: ['کم‌مصرف', 'سریع', 'قابل اتکا']
    },
    {
      name: 'HTTP/HTTPS',
      description: 'پروتکل استاندارد وب با امنیت SSL برای ارتباط امن با سرورها',
      icon: Globe,
      color: 'from-blue-500 to-cyan-600',
      features: ['امن', 'استاندارد', 'سازگار']
    },
    {
      name: 'WebSocket',
      description: 'ارتباط دوطرفه و بلادرنگ برای کنترل زمان واقعی دستگاه‌ها',
      icon: Network,
      color: 'from-cyan-500 to-teal-600',
      features: ['بلادرنگ', 'دوطرفه', 'سریع']
    },
    {
      name: 'Zigbee',
      description: 'پروتکل کم‌مصرف برای شبکه‌های مش با برد متوسط',
      icon: Wifi,
      color: 'from-orange-500 to-red-600',
      features: ['مش نتورک', 'کم‌مصرف', 'خودترمیم']
    },
    {
      name: 'Z-Wave',
      description: 'پروتکل اختصاصی خانه هوشمند با امنیت و پایداری بالا',
      icon: Zap,
      color: 'from-blue-500 to-cyan-600',
      features: ['اختصاصی', 'پایدار', 'امن']
    },
    {
      name: 'Bluetooth LE',
      description: 'ارتباط کم‌مصرف برای دستگاه‌های نزدیک با باتری طولانی',
      icon: Bluetooth,
      color: 'from-teal-500 to-blue-600',
      features: ['کم‌مصرف', 'نزدیک', 'آسان']
    }
  ];

  return (
    <section id="protocols" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 dark:text-green-400 px-4 py-2 rounded-full mb-6">
            <Network className="w-4 h-4" />
            <span className="text-sm">تکنولوژی‌های پشتیبانی</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            پروتکل‌های هوشمندسازی
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            پارسیان از جدیدترین و محبوب‌ترین پروتکل‌های ارتباطی دنیا پشتیبانی می‌کند
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {protocols.map((protocol, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm group hover-lift"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${protocol.color} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  <protocol.icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-2">{protocol.name}</h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {protocol.features.map((feature, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {protocol.description}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-l from-emerald-600 to-cyan-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">پشتیبانی کامل از همه پروتکل‌ها</h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              تیم فنی پارسیان آماده پاسخگویی به سوالات شما در زمینه پیاده‌سازی و استفاده از این پروتکل‌ها می‌باشد
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                راهنمای نصب
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                پشتیبانی فنی
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                آپدیت رایگان
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}