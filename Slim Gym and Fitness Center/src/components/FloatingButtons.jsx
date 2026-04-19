import { MessageCircle, Phone } from 'lucide-react';

const FloatingButtons = () => {
  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <a
        href="https://wa.me/919440276977?text=Hi%2C%20I%20am%20interested%20in%20joining%20Slim%20Gym.%20Please%20provide%20more%20details."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 pulse-ring"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>

      {/* Call Button - Bottom Left */}
      <a
        href="tel:09440276977"
        className="fixed bottom-6 left-6 z-50 bg-primary hover:bg-red-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 pulse-ring"
        aria-label="Call us"
      >
        <Phone size={28} />
      </a>
    </>
  );
};

export default FloatingButtons;
