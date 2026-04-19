import { Clock, Sun, Moon, XCircle, CheckCircle } from 'lucide-react';

const Timings = () => {
  // Get current day
  const getCurrentDay = () => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const today = new Date().getDay();
    return days[today];
  };

  const currentDay = getCurrentDay();

  const weekDays = [
    { day: 'Monday', hasTimings: true },
    { day: 'Tuesday', hasTimings: true },
    { day: 'Wednesday', hasTimings: true },
    { day: 'Thursday', hasTimings: true },
    { day: 'Friday', hasTimings: true },
    { day: 'Saturday', hasTimings: true },
    { day: 'Sunday', hasTimings: false },
  ];

  return (
    <section id="timings" className="py-20 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Gym <span className="gradient-text">Timings</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Plan your workout with flexible daily sessions
          </p>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {weekDays.map((item, index) => {
            const isToday = item.day === currentDay;
            
            return (
              <div
                key={index}
                className={`animate-on-scroll group relative transition-all duration-500 ${
                  isToday ? 'scale-105' : 'hover:scale-[1.02]'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glow Effect for Today */}
                {isToday && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-60"></div>
                )}
                
                {/* Card */}
                <div
                  className={`relative rounded-xl p-6 border transition-all duration-500 ${
                    isToday
                      ? 'bg-dark-900/95 backdrop-blur-xl border-primary/60 shadow-2xl'
                      : 'bg-dark-900/50 backdrop-blur-sm border-gray-700/50 hover:border-primary/40 hover:shadow-xl'
                  }`}
                >
                  {/* Today Badge */}
                  {isToday && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-secondary px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">
                        <CheckCircle size={14} />
                        Today
                      </span>
                    </div>
                  )}

                  {/* Day Header */}
                  <div className="text-center mb-4">
                    <h3 className={`text-xl font-bold mb-2 ${
                      isToday ? 'gradient-text' : 'text-white'
                    }`}>
                      {item.day}
                    </h3>
                    <div className={`w-12 h-1 mx-auto rounded-full ${
                      item.hasTimings ? 'bg-green-500' : 'bg-red-500'
                    }`}></div>
                  </div>

                  {/* Timings or Closed */}
                  {item.hasTimings ? (
                    <div className="space-y-4">
                      {/* Morning Session */}
                      <div className="bg-dark-800/70 rounded-lg p-3 hover:bg-dark-800 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="bg-yellow-500/20 p-1.5 rounded">
                            <Sun size={16} className="text-yellow-400" />
                          </div>
                          <span className="text-sm font-semibold text-gray-300">Morning</span>
                        </div>
                        <p className="text-lg font-bold text-green-400">
                          6:00 AM – 11:00 AM
                        </p>
                      </div>

                      {/* Evening Session */}
                      <div className="bg-dark-800/70 rounded-lg p-3 hover:bg-dark-800 transition-colors">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="bg-blue-500/20 p-1.5 rounded">
                            <Moon size={16} className="text-blue-400" />
                          </div>
                          <span className="text-sm font-semibold text-gray-300">Evening</span>
                        </div>
                        <p className="text-lg font-bold text-green-400">
                          4:00 PM – 9:00 PM
                        </p>
                      </div>

                      {/* Total Hours */}
                      <div className="text-center pt-2">
                        <span className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 px-3 py-1.5 rounded-lg">
                          <Clock size={14} className="text-green-400" />
                          <span className="text-sm font-semibold text-green-400">
                            Total: 10 Hours
                          </span>
                        </span>
                      </div>
                    </div>
                  ) : (
                    /* Sunday Closed */
                    <div className="text-center py-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-4">
                        <XCircle size={32} className="text-red-400" />
                      </div>
                      <p className="text-2xl font-bold text-red-400 mb-2">CLOSED</p>
                      <p className="text-gray-400 text-sm">Rest & Recovery Day</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-12 max-w-3xl mx-auto animate-on-scroll">
          <div className="bg-dark-900/50 border border-gray-700/50 rounded-xl p-5 text-center">
            <p className="text-gray-400">
              <span className="text-primary font-semibold">💡 Note:</span> Timings may vary on public holidays
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timings;
