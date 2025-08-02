import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Globe, ChevronDown, CheckCircle, AlertCircle } from 'lucide-react';

const CountrySelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showMessage, setShowMessage] = useState(false);

  // قائمة الدول المتوفر فيها التطبيق
const availableCountries = [
  'jordan', // ✅ أضف الأردن
  'syria'   // ✅ أضف سوريا إن أردت
];

const countries = [
  { code: 'syria', name: 'سوريا', flag: '🇸🇾' },
  { code: 'jordan', name: 'الأردن', flag: '🇯🇴' },
  { code: 'saudi-arabia', name: 'المملكة العربية السعودية', flag: '🇸🇦' },
  { code: 'uae', name: 'الإمارات العربية المتحدة', flag: '🇦🇪' },
  { code: 'kuwait', name: 'الكويت', flag: '🇰🇼' },
  { code: 'qatar', name: 'قطر', flag: '🇶🇦' },
  { code: 'bahrain', name: 'البحرين', flag: '🇧🇭' },
  { code: 'oman', name: 'عُمان', flag: '🇴🇲' },
  { code: 'egypt', name: 'مصر', flag: '🇪🇬' },
  { code: 'lebanon', name: 'لبنان', flag: '🇱🇧' },
  { code: 'morocco', name: 'المغرب', flag: '🇲🇦' },
  { code: 'tunisia', name: 'تونس', flag: '🇹🇳' },
  { code: 'algeria', name: 'الجزائر', flag: '🇩🇿' },
  { code: 'iraq', name: 'العراق', flag: '🇮🇶' },
  { code: 'palestine', name: 'فلسطين', flag: '🇵🇸' },
  { code: 'yemen', name: 'اليمن', flag: '🇾🇪' }
];

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    setShowMessage(true);
    
    // إخفاء الرسالة بعد 5 ثوانٍ
    setTimeout(() => {
      setShowMessage(false);
    }, 5000);
  };

  const isAvailable = selectedCountry && availableCountries.includes(selectedCountry.code);

  return (
    <div className="relative">
      {/* Country Selector Button */}
<Button
  variant="outline"
  size="sm"
  onClick={() => setIsOpen(!isOpen)}
  className="flex items-center space-x-2"
>
  <Globe className="w-4 h-4" />
  {selectedCountry ? (
    <div className="flex items-center gap-2">
      <span className="text-lg">{selectedCountry.flag}</span>
      <span>{selectedCountry.name}</span>
    </div>
  ) : (
    <span>اختر الدولة</span>
  )}
  <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
</Button>


      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="p-2">
            <p className="text-xs text-gray-500 mb-2 px-2">اختر دولتك لمعرفة توفر التطبيق</p>
            {countries.map((country) => (
              <button
                key={country.code}
                onClick={() => handleCountrySelect(country)}
                className="w-full flex items-center space-x-3 px-3 py-2 text-sm hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="text-lg">{country.flag}</span>
                <span className="flex-1 text-right">{country.name}</span>
                {availableCountries.includes(country.code) && (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Availability Message */}
      {showMessage && selectedCountry && (
        <div className={`absolute top-full left-0 mt-2 w-80 p-4 rounded-lg shadow-lg z-50 ${
          isAvailable 
            ? 'bg-green-50 border border-green-200' 
            : 'bg-orange-50 border border-orange-200'
        }`}>
          <div className="flex items-start space-x-3">
            {isAvailable ? (
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            )}
            <div>
              <p className={`font-medium text-sm ${
                isAvailable ? 'text-green-800' : 'text-orange-800'
              }`}>
                {selectedCountry.flag} {selectedCountry.name}
              </p>
              <p className={`text-xs mt-1 ${
                isAvailable ? 'text-green-700' : 'text-orange-700'
              }`}>
                {isAvailable 
                  ? 'التطبيق متوفر في دولتك! يمكنك تحميله الآن.'
                  : 'التطبيق غير متوفر حالياً. سيتم إشعارك عند توفره قريباً.'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountrySelector;

