import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Textarea } from '@/components/ui/textarea.jsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx';
import { MapPin, Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    company_name: '',
    contact_person: '',
    email: '',
    phone: '',
    country: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null

  // معرفات EmailJS - يجب استبدالها بمعرفاتك الفعلية
  const EMAILJS_SERVICE_ID = 'service_adkubap';
  const EMAILJS_TEMPLATE_ID = 'template_i818f5n';
  const EMAILJS_PUBLIC_KEY = 'CXFz5-0ggGBHQhmVq';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({
      ...prev,
      country: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من الحقول المطلوبة
    if (!formData.company_name || !formData.contact_person || !formData.email || !formData.country || !formData.message) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // إرسال الإيميل باستخدام EmailJS
const result = await emailjs.send(
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  {
    title: 'طلب انضمام جديد',
    company_name: formData.company_name,
    contact_person: formData.contact_person,
    email: formData.email,
    phone: formData.phone,
    country: formData.country,
    message: formData.message
  },
  EMAILJS_PUBLIC_KEY
);


      console.log('Email sent successfully:', result);
      setSubmitStatus('success');
      
      // إعادة تعيين النموذج
      setFormData({
        company_name: '',
        contact_person: '',
        email: '',
        phone: '',
        country: '',
        message: ''
      });

} catch (error) {
  console.error('❌ EmailJS Error:', error?.text || error);
  alert("حدث خطأ في الإرسال: " + (error?.text || error.message || "غير معروف"));
  setSubmitStatus('error');
}

  };

const countries = [
  { value: 'saudi-arabia', label: 'المملكة العربية السعودية' },
  { value: 'uae', label: 'الإمارات العربية المتحدة' },
  { value: 'kuwait', label: 'الكويت' },
  { value: 'qatar', label: 'قطر' },
  { value: 'bahrain', label: 'البحرين' },
  { value: 'oman', label: 'عُمان' },
  { value: 'egypt', label: 'مصر' },
  { value: 'jordan', label: 'الأردن' },
  { value: 'syria', label: 'سوريا' }, // ✅ أضف هذا السطر
  { value: 'lebanon', label: 'لبنان' },
  { value: 'other', label: 'أخرى' }
];


  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            انضم إلى شبكة أرجوان
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            هل تمثل شركة أو مؤسسة وترغب في الانضمام إلى منصة أرجوان؟ تواصل معنا الآن وسنقوم بالرد عليك في أقرب وقت.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* نموذج التواصل */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">نموذج التواصل</h3>
            
            {/* رسالة الحالة */}
            {submitStatus && (
              <div className={`mb-6 p-4 rounded-lg flex items-center space-x-3 ${
                submitStatus === 'success' 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-red-50 border border-red-200'
              }`}>
                {submitStatus === 'success' ? (
                  <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600" />
                )}
                <p className={`text-sm ${
                  submitStatus === 'success' ? 'text-green-800' : 'text-red-800'
                }`}>
                  {submitStatus === 'success' 
                    ? 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.'
                    : 'حدث خطأ في الإرسال. يرجى التأكد من ملء جميع الحقول المطلوبة والمحاولة مرة أخرى.'
                  }
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="company_name" className="block text-sm font-medium text-gray-700 mb-2">
                  اسم الشركة *
                </label>
                <Input
                  id="company_name"
                  name="company_name"
                  type="text"
                  placeholder="اسم شركتك"
                  value={formData.company_name}
                  onChange={handleInputChange}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="contact_person" className="block text-sm font-medium text-gray-700 mb-2">
                  الشخص المسؤول *
                </label>
                <Input
                  id="contact_person"
                  name="contact_person"
                  type="text"
                  placeholder="اسم الشخص المسؤول"
                  value={formData.contact_person}
                  onChange={handleInputChange}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  البريد الإلكتروني *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="company@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  رقم الهاتف
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+966 50 123 4567"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>

              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                  الدولة *
                </label>
                <Select value={formData.country} onValueChange={handleSelectChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="اختر الدولة" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  رسالتك *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="اكتب رسالتك هنا..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="w-full min-h-[120px]"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-purple-600 hover:bg-purple-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin ml-2"></div>
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 ml-2" />
                    إرسال الطلب
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* معلومات التواصل */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">معلومات التواصل</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">مقر الشركة</h4>
                    <p className="text-gray-600">
                      المملكة الاردنية اربد 

                      اربد المدينة
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">البريد الإلكتروني</h4>
                    <p className="text-gray-600">
                      mhamadtaha6377@gmail.com
  

                      mhamadtaha6377@gmail.com

                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-purple-600 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">الهاتف</h4>
                    <p className="text-gray-600">
                      +962 797349820 

                      
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 rounded-2xl p-8">
              <h4 className="text-xl font-bold text-purple-900 mb-4">لماذا تنضم إلى أرجوان؟</h4>
              <ul className="space-y-3 text-purple-800">
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span>وصول إلى قاعدة مستخدمين كبيرة ونشطة</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span>دعم تقني متخصص ومستمر</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span>حلول مخصصة لاحتياجات شركتك</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span>تحليلات وتقارير مفصلة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
