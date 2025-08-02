import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Menu, X } from 'lucide-react';
import CountrySelector from './CountrySelector.jsx';
import Login from './Login.jsx';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const openLogin = () => {
    setIsLoginOpen(true);
  };

  const closeLogin = () => {
    setIsLoginOpen(false);
  };

  return (
    <>
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
<div className="flex items-center space-x-2">
  <div className="w-10 h-10 rounded-lg overflow-hidden">
    <img src="/logo.png" alt="شعار أرجوان" className="w-full h-full object-cover" />
  </div>
  <span className="text-2xl font-bold text-purple-700">أرجوان</span>
</div>


            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">
                الرئيسية
              </a>
              <a href="#updates" className="text-gray-700 hover:text-purple-600 transition-colors">
                التحديثات
              </a>
              <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">
                التواصل
              </a>
            </nav>

            {/* Country Selector & Login */}
            <div className="hidden md:flex items-center space-x-4">
              <CountrySelector />
              <Button 
                onClick={openLogin}
                className="bg-purple-600 hover:bg-purple-700"
              >
                تسجيل الدخول
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
              <nav className="flex flex-col space-y-4 mt-4">
                <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">
                  الرئيسية
                </a>
                <a href="#updates" className="text-gray-700 hover:text-purple-600 transition-colors">
                  التحديثات
                </a>
                <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">
                  التواصل
                </a>
                <div className="flex flex-col space-y-2 pt-4">
                  <CountrySelector />
                  <Button 
                    onClick={openLogin}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    تسجيل الدخول
                  </Button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Login Modal */}
      <Login isOpen={isLoginOpen} onClose={closeLogin} />
    </>
  );
};

export default Header;

