import { useState } from "react";
import { Search, Calendar, MapPin, Star, Shield, Clock } from "lucide-react";

const Hero = ({ onSearch }) => {
  const [location, setLocation] = useState("");
  const [pickUpDate, setPickUpDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury car rental"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-bounce-gentle">
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
          <Star className="h-6 w-6 text-yellow-400" />
        </div>
      </div>
      <div className="absolute top-32 right-16 animate-bounce-gentle" style={{ animationDelay: '1s' }}>
        <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
          <Shield className="h-6 w-6 text-green-400" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="max-w-6xl w-full px-4 text-center">
          {/* Main Heading */}
          <div className="animate-fadeIn">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              <span className="block">PREMIUM</span>
              <span className="block text-gradient bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                CAR RENTAL
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-4 max-w-3xl mx-auto">
              Experience luxury and comfort with our premium fleet of vehicles
            </p>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center space-x-8 mb-12 text-white/80">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-medium">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-sm font-medium">Fully Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
            </div>
          </div>
          {/* Search Form */}
          <div className="glass-effect p-8 rounded-2xl shadow-2xl max-w-4xl mx-auto animate-slideUp">
            <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              Find Your Perfect Ride
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location Input */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pick-up Location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-500" />
                  <input
                    type="text"
                    placeholder="Enter city or location"
                    className="input-field pl-10 group-hover:shadow-lg"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pick-up Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-blue-500" />
                  <input
                    type="date"
                    className="input-field pl-10 group-hover:shadow-lg"
                    value={pickUpDate}
                    onChange={(e) => setPickUpDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex flex-col justify-end">
                <button
                  onClick={() => {
                    onSearch(location, pickUpDate, returnDate);
                  }}
                  className="btn-primary h-12 flex items-center justify-center space-x-2 text-lg font-semibold"
                >
                  <Search className="h-5 w-5" />
                  <span>Search Cars</span>
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">500+</div>
                <div className="text-sm text-gray-600">Premium Cars</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">50+</div>
                <div className="text-sm text-gray-600">Locations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
