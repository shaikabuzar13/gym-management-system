const Transformations = () => {
  const transformations = [
    {
      before: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1583454155184-870a1f63a1c1?w=800&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=800&q=80',
    },
    {
      before: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?w=800&q=80',
    },
  ];

  return (
    <section id="transformations" className="py-20 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Real <span className="gradient-text">Transformations</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            See the results our members have achieved
          </p>
        </div>

        {/* Transformations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {transformations.map((transformation, index) => (
            <div
              key={index}
              className="animate-on-scroll bg-dark-800 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Before Image */}
                <div className="relative group">
                  <img
                    src={transformation.before}
                    alt="Before transformation"
                    className="w-full h-[250px] object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-white px-3 py-1 text-sm font-semibold rounded">
                    Before
                  </span>
                </div>

                {/* After Image */}
                <div className="relative group">
                  <img
                    src={transformation.after}
                    alt="After transformation"
                    className="w-full h-[250px] object-cover"
                  />
                  <span className="absolute bottom-2 left-2 bg-green-600/90 backdrop-blur-sm text-white px-3 py-1 text-sm font-semibold rounded">
                    After
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Transformations;
