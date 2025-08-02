const Gallery = () => {
  const images = [
    '/images/shot1.png',
    '/images/shot2.png',
    '/images/shot3.png',
    '/images/shot4.png',
    '/images/shot5.png',
    '/images/shot6.png'
  ];

  return (
    <section className="py-20 bg-white" id="gallery">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">لقطات من داخل التطبيق</h2>
          <p className="text-lg text-gray-600">تابع أحدث الصور والواجهات التي نضيفها بشكل مستمر</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <div key={index} className="rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow">
              <img src={src} alt={`App Screenshot ${index + 1}`} className="w-full h-64 object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
