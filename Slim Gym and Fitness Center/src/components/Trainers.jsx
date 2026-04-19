const Trainers = () => {
  const trainers = [
    {
      name: 'Rajesh Kumar',
      role: 'Head Trainer & Founder',
      bio: 'Certified fitness expert with 10+ years of experience. Specializes in strength training and body transformation.',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600&q=80',
    },
    {
      name: 'Srinivas Reddy',
      role: 'Senior Fitness Coach',
      bio: 'Expert in weight loss programs and functional training. Passionate about helping clients achieve their fitness goals.',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80',
    },
    {
      name: 'Anjali Sharma',
      role: 'Nutrition & Wellness Coach',
      bio: 'Certified nutritionist and yoga instructor. Combines fitness with proper nutrition for optimal results.',
      image: 'https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=600&q=80',
    },
  ];

  return (
    <section id="trainers" className="py-20 md:py-28 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Meet Our <span className="gradient-text">Expert Trainers</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Our certified professionals are dedicated to guiding you on your fitness journey
          </p>
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <div
              key={index}
              className="animate-on-scroll glass rounded-2xl overflow-hidden card-hover"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Trainer Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent"></div>
              </div>

              {/* Trainer Info */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{trainer.name}</h3>
                <p className="text-primary font-semibold mb-3">{trainer.role}</p>
                <p className="text-gray-400">{trainer.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
