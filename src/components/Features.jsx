import { Shield, Zap, Heart, Globe, Users, Smartphone } from 'lucide-react';

const Features = () => {
  const features = [
    {
      image: '/images/fast.png',
      title: "توصيل فائق السرعة",
      description: "نصل إليك في أسرع وقت ممكن، دون تأخير"
    },
    {
      image: '/images/secure.png',
      title: "خصوصية محمية",
      description: "نضمن أمان بياناتك وسريتها بأعلى المعايير"
    },
    {
      image: '/images/design.png',
      title: "واجهة مريحة",
      description: "تصميم مبسط يجعل تجربة الاستخدام ممتعة"
    },
    {
      image: '/images/global.png',
      title: "خدمات متعددة",
      description: "نلبي كافة احتياجاتك من مكان واحد"
    },
    {
      image: '/images/community.png',
      title: "خدمة عملاء فعالة",
      description: "فريق دعم متواجد دائمًا لخدمتك"
    },
    {
      image: '/images/devices.png',
      title: "متوافق مع الأجهزة",
      description: "يعمل بكفاءة على جميع أنواع الأجهزة"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">لماذا تختار أرجوان؟</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            نقدم لك مجموعة من الميزات المتطورة التي تجعل تجربتك مع التطبيق استثنائية ومميزة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 hover:border-purple-200"
            >
              <div className="w-16 h-16 mx-auto mb-6">
                <img 
                  src={feature.image} 
                  alt={feature.title} 
                  className="w-full h-full object-contain rounded-full border border-purple-100"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{feature.title}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Features;

