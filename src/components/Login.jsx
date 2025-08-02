import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Globe, LogIn, AlertCircle, CheckCircle, X } from 'lucide-react';

const Login = ({ isOpen, onClose }) => {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showAvailabilityMessage, setShowAvailabilityMessage] = useState(false);
  const [isAppAvailable, setIsAppAvailable] = useState(false);

  // قائمة الدول المتوفر فيها التطبيق
// قائمة الدول المتوفر فيها التطبيق
const availableCountries = ['jordan', 'syria'];

const countries = [
  { code: 'saudi-arabia', name: 'المملكة العربية السعودية', flag: '🇸🇦' },
  { code: 'uae', name: 'الإمارات العربية المتحدة', flag: '🇦🇪' },
  { code: 'kuwait', name: 'الكويت', flag: '🇰🇼' },
  { code: 'qatar', name: 'قطر', flag: '🇶🇦' },
  { code: 'bahrain', name: 'البحرين', flag: '🇧🇭' },
  { code: 'oman', name: 'عُمان', flag: '🇴🇲' },
  { code: 'egypt', name: 'مصر', flag: '🇪🇬' },
  { code: 'jordan', name: 'الأردن', flag: '🇯🇴' },
  { code: 'lebanon', name: 'لبنان', flag: '🇱🇧' },
  { code: 'morocco', name: 'المغرب', flag: '🇲🇦' },
  { code: 'tunisia', name: 'تونس', flag: '🇹🇳' },
  { code: 'algeria', name: 'الجزائر', flag: '🇩🇿' },
  { code: 'iraq', name: 'العراق', flag: '🇮🇶' },
  { code: 'syria', name: 'سوريا', flag: '🇸🇾' },
  { code: 'palestine', name: 'فلسطين', flag: '🇵🇸' },
  { code: 'yemen', name: 'اليمن', flag: '🇾🇪' }
];


const handleCountryChange = (code) => {
  const cleanedCode = code?.trim().toLowerCase();
  console.log('✅ الدولة المختارة فعليًا:', cleanedCode);
  console.log('📦 هل التطبيق متوفر لهذه الدولة؟', availableCountries.includes(cleanedCode));

  const selected = countries.find((c) => c.code === cleanedCode);
setSelectedCountry(selected);

 setIsAppAvailable(availableCountries.includes(selected.code));

  setShowAvailabilityMessage(true);
};


  const handleLogin = (e) => {
    e.preventDefault();
    if (!selectedCountry) {
      alert('يرجى اختيار الدولة أولاً');
      return;
    }
    if (!isAppAvailable) {
      alert('التطبيق غير متوفر في دولتك حالياً. سيتم إشعارك عند توفره.');
      return;
    }
    console.log('Login attempt:', { email, password, country: selectedCountry });
    alert('تم تسجيل الدخول بنجاح!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">تسجيل الدخول</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          {/* Country Selection */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Globe className="w-4 h-4 inline ml-2" />
              اختر دولتك
            </label>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-2">
              {countries.map((country) => {
                const isSelected = selectedCountry === country.code.toLowerCase();
                return (
                  <button
                    key={country.code}
                    onClick={() => handleCountryChange(country.code)}
                    className={`flex items-center space-x-2 p-2 rounded-lg text-sm transition-colors ${
                      isSelected
                        ? 'bg-purple-100 border-2 border-purple-600 text-purple-800'
                        : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    <span className="text-lg">{country.flag}</span>
                    <span className="text-xs">{country.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Availability Message */}
          {showAvailabilityMessage && (
            <div className={`mb-6 p-4 rounded-lg border ${
              isAppAvailable 
                ? 'bg-green-50 border-green-200' 
                : 'bg-orange-50 border-orange-200'
            }`}>
              <div className="flex items-center space-x-2">
                {isAppAvailable ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                )}
                <p className={`text-sm font-medium ${
                  isAppAvailable ? 'text-green-800' : 'text-orange-800'
                }`}>
                  {isAppAvailable 
                    ? 'ممتاز! التطبيق متوفر في دولتك. يمكنك تسجيل الدخول الآن.'
                    : 'التطبيق غير متوفر في دولتك حالياً. سيتم توفيره قريباً!'
                  }
                </p>
              </div>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                كلمة المرور
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <Button 
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 py-3"
              disabled={!selectedCountry}
            >
              <LogIn className="w-5 h-5 ml-2" />
              {isAppAvailable ? 'تسجيل الدخول' : 'إشعارني عند التوفر'}
            </Button>
          </form>

          {/* Additional Options */}
          <div className="mt-6 text-center">
            <a href="#" className="text-sm text-purple-600 hover:text-purple-700">
              نسيت كلمة المرور؟
            </a>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              ليس لديك حساب؟{' '}
              <a href="#" className="text-purple-600 hover:text-purple-700 font-medium">
                إنشاء حساب جديد
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
