const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Plans', href: '#plans' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Timings', href: '#timings' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-dark-800 border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-black gradient-text mb-4">SLIM GYM</h3>
            <p className="text-gray-400 mb-4">
              Transform Your Body. Build Your Strength.
            </p>
            <p className="text-gray-400 text-sm">
              Premium fitness center in Maddur Nagar, Kurnool with world-class equipment and expert trainers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-400">
              <p>
                <span className="font-semibold text-white">Phone:</span>{' '}
                <a href="tel:09440276977" className="hover:text-primary transition-colors">
                  9440276977
                </a>
              </p>
              <p>
                <span className="font-semibold text-white">Address:</span>{' '}
                50-752C3, Opposite Maddur Nagar Beside HDFC Bank, Tagore Nagar, Kurnool, Andhra Pradesh 518002
              </p>
              <p>
                <span className="font-semibold text-white">WhatsApp:</span>{' '}
                <a
                  href="https://wa.me/919440276977?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Slim%20Gym%20%26%20Fitness%20Center."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Chat with us
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Slim Gym & Fitness Center. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm text-center md:text-right">
              Designed with ❤️ for fitness enthusiasts
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
