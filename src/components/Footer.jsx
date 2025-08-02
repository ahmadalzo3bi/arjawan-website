import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
<div className="w-10 h-10 rounded-lg overflow-hidden">
  <img src="/logo.png" alt="شعار أرجوان" className="w-full h-full object-cover" />
</div>

              <span className="text-2xl font-bold text-purple-400">أرجوان</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-4">
              تطبيق متطور يجمع بين التقنية الحديثة والتصميم الأنيق لتوفير تجربة فريدة ومميزة.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-purple-400">روابط سريعة</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-400 hover:text-purple-400 transition-colors">
                  الرئيسية
                </a>
              </li>
              <li>
                <a href="#updates" className="text-gray-400 hover:text-purple-400 transition-colors">
                  التحديثات
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-purple-400 transition-colors">
                  التواصل
                </a>
              </li>
<li>
  <a
    href="https://doc-hosting.flycricket.io/arjwan-privacy-policy/e7d6a0ba-52dc-41a0-9754-a467fd5c8787/privacy"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-purple-400 transition-colors"
  >
    سياسة الخصوصية
  </a>
</li>

            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-purple-400">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">mhamadtaha6377@gmail.com
</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">+962 797349820</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-purple-400" />
                <span className="text-gray-400">اربد , المملكة الاردنية</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
  <h3 className="text-lg font-semibold mb-6 text-purple-400">تابعنا</h3>
  <div className="flex space-x-4">
    {/* Facebook */}
    <a 
      href="https://www.facebook.com/ArjoanApp" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center transition-colors"
    >
      <img src="/facebook-icon.png" alt="Facebook" className="w-5 h-5" />
    </a>

    {/* Instagram */}
    <a 
      href="https://www.instagram.com/arjoan_app/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center transition-colors"
    >
      <img src="/instagram-icon.png" alt="Instagram" className="w-5 h-5" />
    </a>

    {/* Google Play */}
    <a 
      href="https://play.google.com/store/apps/details?id=com.merchant_app.merchant_app&pcampaignid=web_share" 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-10 h-10 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center transition-colors"
    >
      <img src="/googleplay-icon.png" alt="Google Play" className="w-5 h-5" />
    </a>
  </div>
</div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 أرجوان. جميع الحقوق محفوظة.
            </p>
            <p className="text-gray-400 text-sm flex items-center mt-4 md:mt-0">
              صُنع بـ <Heart className="w-4 h-4 text-red-500 mx-1" /> في المملكة الاردنية في سواعد سوريا
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

