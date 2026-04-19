import { Dumbbell, Activity, UserCheck, Target, Flame, HeartPulse } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Dumbbell size={40} />,
      title: 'Weight Training',
      description: 'Build muscle and strength with our comprehensive weight training programs using premium equipment.',
    },
    {
      icon: <Activity size={40} />,
      title: 'Cardio Training',
      description: 'Improve endurance and burn calories with our state-of-the-art cardio machines and programs.',
    },
    {
      icon: <UserCheck size={40} />,
      title: 'Personal Training',
      description: 'Get one-on-one guidance from certified trainers tailored to your specific fitness goals.',
    },
    {
      icon: <Flame size={40} />,
      title: 'Fat Loss Programs',
      description: 'Effective fat burning programs combining HIIT, strength training, and nutritional guidance.',
    },
    {
      icon: <Target size={40} />,
      title: 'Muscle Gain Programs',
      description: 'Structured muscle building programs with progressive overload and proper nutrition planning.',
    },
    {
      icon: <HeartPulse size={40} />,
      title: 'Fitness Assessment',
      description: 'Comprehensive body composition analysis and fitness evaluations to track your progress.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive fitness solutions designed to help you achieve your health and fitness goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="animate-on-scroll glass p-8 rounded-2xl card-hover group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center animate-on-scroll">
          <p className="text-gray-400 mb-6 text-lg">
            Ready to start your fitness journey?
          </p>
          <a
            href="https://wa.me/919440276977?text=Hi%2C%20I%20want%20to%20start%20my%20fitness%20journey%20at%20Slim%20Gym.%20Please%20guide%20me%20with%20available%20programs."            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block px-10 py-4 rounded-full font-bold text-lg"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
