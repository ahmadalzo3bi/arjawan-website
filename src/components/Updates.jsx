import { Calendar, Download, Star, Zap, Shield, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';

const Updates = () => {
  const updates = [
    {
      version: "الإصدار 2.1.0",
      date: "15 يناير 2024",
      title: "تحديث كبير مع ميزات جديدة",
      description: "إضافة ميزات جديدة لتحسين تجربة المستخدم وزيادة الأمان",
      features: [
        "واجهة مستخدم محدثة بالكامل",
        "تحسينات في الأداء بنسبة 40%",
        "إضافة الوضع المظلم",
        "دعم اللغات الجديدة"
      ],
      icon: <Zap className="w-6 h-6 text-purple-600" />,
      isLatest: true
    },
    {
      version: "الإصدار 2.0.5",
      date: "28 ديسمبر 2023",
      title: "إصلاحات أمنية مهمة",
      description: "تحديث أمني مهم مع إصلاحات للأخطاء المكتشفة",
      features: [
        "إصلاحات أمنية متقدمة",
        "تحسين استقرار التطبيق",
        "إصلاح مشاكل الاتصال",
        "تحسينات في سرعة التحميل"
      ],
      icon: <Shield className="w-6 h-6 text-purple-600" />,
      isLatest: false
    },
    {
      version: "الإصدار 2.0.0",
      date: "10 نوفمبر 2023",
      title: "إطلاق الإصدار الثاني",
      description: "إصدار جديد كلياً مع تصميم عصري وميزات متطورة",
      features: [
        "تصميم جديد كلياً",
        "ميزات ذكية مدعومة بالذكاء الاصطناعي",
        "تحسينات جذرية في الأداء",
        "دعم الأجهزة الجديدة"
      ],
      icon: <Smartphone className="w-6 h-6 text-purple-600" />,
      isLatest: false
    }
  ];

  return (
    <section id="updates" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            آخر التحديثات
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            تابع أحدث التطويرات والميزات الجديدة في تطبيق أرجوان. نحن نعمل باستمرار على تحسين التطبيق وإضافة ميزات جديدة.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {updates.map((update, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 ${
                update.isLatest ? 'border-purple-600' : 'border-gray-300'
              } hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex items-center space-x-4 mb-4 md:mb-0">
                  <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full">
                    {update.icon}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-xl font-bold text-gray-900">{update.version}</h3>
                      {update.isLatest && (
                        <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          الأحدث
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-gray-500 mt-1">
                      <Calendar className="w-4 h-4" />
                      <span>{update.date}</span>
                    </div>
                  </div>
                </div>
<a href="https://play.google.com/store/apps/details?id=com.merchant_app.merchant_app&pcampaignid=web_share" target="_blank" rel="noopener noreferrer">
  <Button 
    variant="outline" 
    size="sm"
    className="border-purple-600 text-purple-600 hover:bg-purple-50"
  >
    <Download className="w-4 h-4 ml-2" />
    تحميل
  </Button>
</a>

              </div>

              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                {update.title}
              </h4>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {update.description}
              </p>

              <div className="grid md:grid-cols-2 gap-3">
                {update.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-2">
                    <Star className="w-4 h-4 text-purple-600 fill-current" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg" 
            className="bg-purple-600 hover:bg-purple-700 text-lg px-8 py-3"
          >
            عرض جميع التحديثات
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Updates;

