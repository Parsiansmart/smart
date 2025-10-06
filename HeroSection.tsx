import { Button } from './ui/button';
import { ArrowLeft, Zap, Shield, Wifi } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm">جدیدترین تکنولوژی هوشمندسازی</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-l from-emerald-600 via-cyan-600 to-blue-500 bg-clip-text text-transparent">
              آینده خانه هوشمند
            </span>
            <br />
            در دستان شما
          </h1>

          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            با پارسیان، خانه خود را به یک مرکز هوشمند تبدیل کنید. کنترل همه چیز با یک کلیک، از هر جای دنیا.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-l from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white px-8 py-6 text-lg hover-lift"
              onClick={() => window.open('http://192.168.4.1', '_blank')}
            >
              شروع کنید
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="px-8 py-6 text-lg border-2"
              onClick={() => window.open('https://i.diawi.com/jYurYF', '_blank')}
            >
              دانلود اپلیکیشن
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-2xl mb-2">100%</h3>
              <p className="text-gray-600 dark:text-gray-300">امنیت داده‌ها</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Wifi className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-2xl mb-2">24/7</h3>
              <p className="text-gray-600 dark:text-gray-300">دسترسی آنلاین</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-bold text-2xl mb-2">50%</h3>
              <p className="text-gray-600 dark:text-gray-300">صرفه‌جویی انرژی</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}