const Hero = () => {
  const scrollToPlans = () => {
    document.querySelector('#plans')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero-bg min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/50 via-transparent to-dark-900"></div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-fade-in-up">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-300 mb-4 tracking-wide">
            Welcome to
          </h2>
        </div>
        
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="gradient-text">SLIM GYM</span>
            <br />
            <span className="text-white">& Fitness Center</span>
          </h1>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-xl sm:text-2xl md:text-3xl font-light text-gray-200 mb-4">
            Transform Your Body. Build Your Strength.
          </p>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
            Premium fitness facility in Maddur Nagar, Kurnool with modern equipment and expert trainers
          </p>
        </div>

        <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center items-center" style={{ animationDelay: '0.8s' }}>
          <a
            href="https://wa.me/919440276977?text=Hi%2C%20I%20am%20interested%20in%20joining%20Slim%20Gym.%20Can%20I%20know%20more%20about%20membership%20plans%20and%20timings%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-10 py-4 rounded-full font-bold text-lg w-full sm:w-auto text-center"
          >
            Join Now
          </a>
          <a
            href="tel:09440276977"
            className="btn-outline px-10 py-4 rounded-full font-bold text-lg w-full sm:w-auto text-center"
          >
            Call Now
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-fade-in mt-16" style={{ animationDelay: '1.2s' }}>
          <div className="w-6 h-10 border-2 border-white/50 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
