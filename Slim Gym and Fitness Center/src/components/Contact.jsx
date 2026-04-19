import { useState } from 'react';
import { Phone, MapPin, Mail, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields
    if (!formData.name.trim() || !formData.phone.trim() || !formData.goal || !formData.message.trim()) {
      setError(true);
      setSubmitted(false);
      setTimeout(() => setError(false), 3000);
      return;
    }

    setError(false);
    setSubmitted(true);

    // Create WhatsApp message
    const whatsappMessage = `Hi, my name is ${formData.name}. My phone number is ${formData.phone}. My goal is ${formData.goal}. ${formData.message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/919440276977?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');

    // Reset form
    setFormData({ name: '', phone: '', goal: '', message: '' });
    
    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Have questions? We'd love to hear from you. Contact us today!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="animate-on-scroll">
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Phone size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Phone</h4>
                    <a
                      href="tel:09440276977"
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      9440276977
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Address</h4>
                    <p className="text-gray-400">
                      50-752C3, Opposite Maddur Nagar Beside HDFC Bank, Tagore Nagar, Kurnool,<br />
                      Andhra Pradesh 518002, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail size={24} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">WhatsApp</h4>
                    <a
                      href="https://wa.me/919440276977?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Slim%20Gym%20%26%20Fitness%20Center."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      Chat with us on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="mt-8">
                {/* Map Header */}
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={20} className="text-primary" />
                  <p className="text-gray-300 font-medium">Find us on Google Maps</p>
                </div>

                {/* Clickable Map Container */}
                <a
                  href="https://www.google.com/maps/place/Slim+Gym+and+Fitness+Center/@15.8090145,78.0403125,18.5z/data=!4m6!3m5!1s0x3bb5ddece8f73177:0x65733cfe1d59af49!8m2!3d15.8099268!4d78.0406919!16s%2Fg%2F11f3jp1ql1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group relative overflow-hidden rounded-xl cursor-pointer"
                >
                  {/* Map Overlay on Hover */}
                  <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/20 transition-all duration-300 z-10 pointer-events-none"></div>
                  
                  {/* Map Iframe with pointer-events-none */}
                  <div className="relative overflow-hidden rounded-xl">
                    <iframe
                      src="https://www.google.com/maps?q=Slim+Gym+and+Fitness+Center+Kurnool&output=embed"
                      width="100%"
                      height="300"
                      style={{ border: 0, borderRadius: '12px' }}
                      className="w-full pointer-events-none transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                      allowFullScreen=""
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Slim Gym Location"
                    ></iframe>
                  </div>

                  {/* Desktop Hover Indicator */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:flex">
                    <div className="bg-dark-900/80 backdrop-blur-sm px-6 py-3 rounded-full">
                      <p className="text-white font-semibold flex items-center gap-2">
                        <MapPin size={18} />
                        Open in Google Maps
                      </p>
                    </div>
                  </div>

                  {/* Mobile Tap Indicator */}
                  <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-20 pointer-events-none md:hidden">
                    <div className="bg-dark-900/70 backdrop-blur-sm px-4 py-2 rounded-full">
                      <p className="text-white text-xs font-medium flex items-center gap-1">
                        <MapPin size={14} />
                        Tap to open in Google Maps
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-on-scroll">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-8">Send us a Message</h3>

              {submitted && (
                <div className="mb-6 p-4 bg-green-900/30 border border-green-500/50 rounded-lg">
                  <p className="text-green-400 text-center font-semibold">
                    ✓ Redirecting to WhatsApp...
                  </p>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg">
                  <p className="text-red-400 text-center font-semibold">
                    ✗ Please fill all fields
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-all placeholder-gray-500"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-all placeholder-gray-500"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label htmlFor="goal" className="block text-sm font-semibold mb-2">
                    Select Your Goal
                  </label>
                  <select
                    id="goal"
                    name="goal"
                    value={formData.goal}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-all text-gray-300"
                  >
                    <option value="">Select your fitness goal</option>
                    <option value="Weight Loss">Weight Loss</option>
                    <option value="Muscle Gain">Muscle Gain</option>
                    <option value="General Fitness">General Fitness</option>
                    <option value="Body Toning">Body Toning</option>
                    <option value="Strength Training">Strength Training</option>
                    <option value="Cardio Fitness">Cardio Fitness</option>
                    <option value="Personal Training">Personal Training</option>
                    <option value="Beginner Fitness">Beginner Fitness</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-dark-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-primary transition-all resize-none placeholder-gray-500"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Send via WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
