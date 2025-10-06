import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Send, Mail, MessageCircle, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  const handleSendEmail = () => {
    if (message.trim()) {
      const subject = 'پیام از سایت پارسیان';
      const body = `
پیام: ${message}
${email ? `\nایمیل فرستنده: ${email}` : ''}
      `;
      window.open(
        `mailto:ticketsuupporting@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
        '_blank'
      );
      setMessage('');
      setEmail('');
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-50/50 dark:bg-gray-900/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full mb-6">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm">در تماس باشید</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            سوال دارید؟ بپرسید!
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            تیم پشتیبانی پارسیان آماده پاسخگویی به سوالات شما در هر ساعت از شبانه‌روز می‌باشد
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8 border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Mail className="w-6 h-6 text-blue-600" />
              ارسال پیام
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">ایمیل (اختیاری)</label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">پیام شما</label>
                <textarea
                  placeholder="سوال یا پیام خود را اینجا بنویسید..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={6}
                  className="w-full p-3 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <Button
                onClick={handleSendEmail}
                disabled={!message.trim()}
                className="w-full bg-gradient-to-l from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white hover-lift"
                size="lg"
              >
                ارسال پیام
                <Send className="w-4 h-4 mr-2" />
              </Button>
            </div>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">ایمیل پشتیبانی</h3>
                  <p className="text-gray-600 dark:text-gray-300">ticketsuupporting@gmail.com</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    پاسخ در کمتر از 24 ساعت
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">پشتیبانی تلفنی</h3>
                  <p className="text-gray-600 dark:text-gray-300">در حال راه‌اندازی</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    به زودی در دسترس خواهد بود
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white/70 dark:bg-gray-800/50 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">دفتر مرکزی</h3>
                  <p className="text-gray-600 dark:text-gray-300">اصفهان</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    خدمات آنلاین در ایران
                  </p>
                </div>
              </div>
            </Card>

            <div className="bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-teal-500/20 to-cyan-500/20 animate-pulse"></div>
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-2">پشتیبانی فوری</h3>
                <p className="text-emerald-100 text-sm mb-4">
                  برای مسائل فوری و بحرانی، از فرم بالا استفاده کنید و موضوع را "فوری" ذکر کنید.
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></div>
                  <span>آنلاین و آماده پاسخگویی</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}