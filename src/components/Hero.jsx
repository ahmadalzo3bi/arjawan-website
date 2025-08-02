import { Button } from '@/components/ui/button.jsx';
import { Download, Star, Users, Smartphone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-purple-50 to-purple-100 py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              مرحباً بك في
              <span className="text-purple-600 block">أرجوان</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              تطبيق متطور يجمع بين التقنية الحديثة والتصميم الأنيق لتوفير تجربة فريدة ومميزة. 
              انضم إلى آلاف المستخدمين الذين يثقون بأرجوان لحياة أفضل وأكثر تنظيماً.
            </p>
            
            {/* Stats */}
            <div className="flex justify-center lg:justify-start space-x-8 mb-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-purple-600 mb-1">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold text-2xl">4.8</span>
                </div>
                <p className="text-sm text-gray-500">تقييم المستخدمين</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-purple-600 mb-1">
                  <Users className="w-5 h-5" />
                  <span className="font-bold text-2xl">50K+</span>
                </div>
                <p className="text-sm text-gray-500">مستخدم نشط</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 text-purple-600 mb-1">
                  <Download className="w-5 h-5" />
                  <span className="font-bold text-2xl">100K+</span>
                </div>
                <p className="text-sm text-gray-500">تحميل</p>
              </div>
            </div>

{/* CTA Buttons */}
<div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
  <a href="https://play.google.com/store/apps/details?id=com.merchant_app.merchant_app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer">
    <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-3">
      <Download className="w-5 h-5 ml-2" />
      تحميل التطبيق
    </Button>
  </a>
  <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-purple-600 text-purple-600 hover:bg-purple-50">
    تعرف على المزيد
  </Button>
</div>

          </div>

          {/* Phone Mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-96 bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl shadow-2xl flex items-center justify-center">
                <div className="w-72 h-88 bg-white rounded-2xl shadow-inner flex items-center justify-center">
                  <div className="text-center">
<img
  src="/images/app-preview.png"
  alt="واجهة تطبيق أرجوان"
  className="w-40 h-40 object-contain mx-auto mb-4"
/>
<h3 className="text-xl font-bold text-purple-700 mb-2">أرجوان</h3>
<p className="text-gray-600 text-sm">تجربة ذكية لكل احتياجاتك اليومية</p>

                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-400 rounded-full opacity-70 animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-300 rounded-full opacity-70 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

