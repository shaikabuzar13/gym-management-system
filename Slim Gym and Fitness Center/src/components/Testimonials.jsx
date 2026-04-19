import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rahul Kumar',
      review: 'Great gym with amazing trainers. I lost 8kg in 3 months!',
    },
    {
      name: 'Priya Sharma',
      review: 'Best fitness center in Kurnool. The personal training sessions are worth it!',
    },
    {
      name: 'Venkat Reddy',
      review: 'Joined for weight loss and exceeded my goals. Down 12kg in 4 months!',
    },
    {
      name: 'Anjali Singh',
      review: 'Clean facility, friendly staff, and excellent equipment. Highly recommend!',
    },
    {
      name: 'Karthik Nair',
      review: 'The transformation programs really work. I gained 5kg muscle in 6 months!',
    },
    {
      name: 'Deepika Rao',
      review: 'Affordable pricing with premium quality training. Best decision ever!',
    },
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our <span className="gradient-text">Members Say</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Real feedback from real members who transformed their lives
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="animate-on-scroll glass rounded-xl p-6 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-gray-300 mb-4 leading-relaxed italic">
                "{testimonial.review}"
              </p>

              {/* Member Name */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-700">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs">Verified Member</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
