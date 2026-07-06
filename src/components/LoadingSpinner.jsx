import { Car } from 'lucide-react';

const LoadingSpinner = ({ message = "Loading amazing cars for you..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      {/* Animated Car Icon */}
      <div className="relative mb-8">
        <div className="animate-bounce-gentle">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Car className="h-10 w-10 text-white" />
          </div>
        </div>
        
        {/* Rotating Ring */}
        <div className="absolute inset-0 w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>

      {/* Loading Text */}
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{message}</h3>
      <p className="text-gray-600 text-center max-w-md">
        We're finding the perfect vehicles for your journey. This won't take long!
      </p>

      {/* Loading Dots */}
      <div className="flex space-x-2 mt-6">
        <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-3 h-3 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
