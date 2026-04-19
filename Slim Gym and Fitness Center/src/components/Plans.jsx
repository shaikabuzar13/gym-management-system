import { Check, X, Dumbbell, Heart } from 'lucide-react';

const Plans = () => {
  const plans = [
    {
      name: 'Fitness Training',
      icon: <Dumbbell size={32} />,
      iconBg: 'bg-primary/10',
      pricing: [
        { duration: 'Monthly', price: '₹1000' },
        { duration: 'Quarterly', price: '₹2500' },
        { duration: 'Half Yearly', price: '₹4500' },
        { duration: 'Yearly', price: '₹8500' },
      ],
      features: [
        'Full gym equipment access',
        'Strength training machines',
        'Free weights section',
        'Morning & evening batches available',
      ],
      limitations: [],
      whatsappMessage: 'Hi, I want to join Fitness Training plan',
    },
    {
      name: 'Cardio Fitness',
      icon: <Heart size={32} />,
      iconBg: 'bg-secondary/10',
      pricing: [
        { duration: 'Monthly', price: '₹1500' },
        { duration: 'Quarterly', price: '₹3500' },
        { duration: 'Half Yearly', price: '₹7500' },
        { duration: 'Yearly', price: '₹15000' },
      ],
      features: [
        'Treadmill access',
        'Cycling access',
        'Full cardio equipment',
        'Cardio training space',
      ],
      limitations: [],
      whatsappMessage: 'Hi, I want to join Cardio Fitness plan',
    },
  ];

  return (
    <section id="plans" className="py-20 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Membership <span className="gradient-text">Plans</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Choose your fitness journey with flexible plans
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="animate-on-scroll group relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Gradient Border Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-sm"></div>
              
              {/* Card Content */}
              <div className="relative bg-dark-800/90 backdrop-blur-xl rounded-2xl p-8 md:p-10 h-full border border-gray-700/50 group-hover:border-primary/50 transition-all duration-500">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${plan.iconBg} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-primary">
                      {plan.icon}
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">{plan.name}</h3>
                  <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
                </div>

                {/* Pricing Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {plan.pricing.map((tier, idx) => (
                    <div
                      key={idx}
                      className="bg-dark-700/50 rounded-xl p-4 text-center hover:bg-dark-700 transition-all duration-300 hover:scale-[1.02] border border-gray-600/30"
                    >
                      <p className="text-gray-400 text-sm mb-2">{tier.duration}</p>
                      <p className="text-2xl md:text-3xl font-bold gradient-text">{tier.price}</p>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-700/50 my-6"></div>

                {/* Features */}
                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mt-0.5">
                        <Check size={14} className="text-green-400" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Limitations */}
                {plan.limitations.length > 0 && (
                  <div className="space-y-3 mb-8">
                    {plan.limitations.map((limitation, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 bg-red-500/20 rounded-full flex items-center justify-center mt-0.5">
                          <X size={14} className="text-red-400" />
                        </div>
                        <span className="text-gray-400">{limitation}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* CTA Button */}
                <a
                  href={`https://wa.me/919440276977?text=${encodeURIComponent(plan.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 rounded-xl font-bold text-lg btn-primary transition-all duration-300 hover:shadow-lg"
                >
                  Join Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Important Notes */}
        <div className="mt-12 max-w-4xl mx-auto animate-on-scroll">
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/30 rounded-2xl p-6 md:p-8">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <p className="text-gray-300">
                  <span className="font-semibold text-white">Important:</span> Fees must be paid in advance
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">⚠️</span>
                <p className="text-gray-300">
                  <span className="font-semibold text-white">Policy:</span> Once paid, fees are non-refundable
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
