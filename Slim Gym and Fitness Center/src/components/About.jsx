import { Dumbbell, Users, Trophy, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Dumbbell size={48} />,
      title: 'Modern Equipment',
      description: 'State-of-the-art fitness equipment from top brands to help you achieve your fitness goals efficiently.',
    },
    {
      icon: <Users size={48} />,
      title: 'Expert Trainers',
      description: 'Certified and experienced trainers dedicated to guiding you through personalized workout programs.',
    },
    {
      icon: <Trophy size={48} />,
      title: 'Proven Results',
      description: 'Hundreds of successful transformations with our structured training and nutrition programs.',
    },
    {
      icon: <Heart size={48} />,
      title: 'Motivating Environment',
      description: 'A supportive and energetic atmosphere that keeps you motivated and consistent on your fitness journey.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">Slim Gym?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We're not just a gym – we're a community dedicated to helping you become the best version of yourself.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-on-scroll glass p-8 rounded-2xl card-hover text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-primary mb-6 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 glass rounded-2xl p-8 md:p-12 animate-on-scroll">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-black gradient-text mb-2">1500+</div>
              <div className="text-gray-400">Happy Members</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black gradient-text mb-2">8+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-black gradient-text mb-2">1000+</div>
              <div className="text-gray-400">Success Stories</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
