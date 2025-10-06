import { Cpu, Github, Mail, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gray-900 dark:bg-black text-white py-12 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-teal-900/10 to-cyan-900/20"></div>
      <div className="relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl">پارسیان</span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                پیشرو در زمینه هوشمندسازی خانه و ساختمان. ما تکنولوژی روز دنیا را به خانه شما می‌آوریم.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg flex items-center justify-center hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300">
                  <Github className="w-5 h-5" />
                </a>
                <a href="mailto:ticketsuupporting@gmail.com" className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg flex items-center justify-center hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg flex items-center justify-center hover:from-emerald-600 hover:to-cyan-600 transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">محصولات</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">کنترل پنل</a></li>
              <li><a href="#" className="hover:text-white transition-colors">اپلیکیشن موبایل</a></li>
              <li><a href="#" className="hover:text-white transition-colors">سنسورها</a></li>
              <li><a href="#" className="hover:text-white transition-colors">کلیدهای هوشمند</a></li>
            </ul>
          </div>

            {/* Support */}
            <div>
              <h3 className="font-bold text-lg mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">پشتیبانی</h3>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">راهنمای نصب</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">سوالات متداول</a></li>
                <li><a href="#contact" className="hover:text-emerald-400 transition-colors">تماس با ما</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">گارانتی</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gradient-to-r from-emerald-800/50 to-cyan-800/50 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 PJA Group. تمامی حقوق محفوظ است.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">حریم خصوصی</a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">شرایط استفاده</a>
              <a href="#" className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">قوانین</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}