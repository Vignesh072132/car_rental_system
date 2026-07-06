import { useState, useEffect } from 'react';
import { MapPin, Star, Users, Calendar, Heart, Eye, Bookmark, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCarImage } from '../utils/carImages';

const CarCard = ({ id, image, title, price, location, rating, seats, make, model }) => {
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  // Get appropriate image for the car
  const carImage = getCarImage(make || title, image);

  // Check if car is already liked/bookmarked from localStorage
  useEffect(() => {
    const likedCars = JSON.parse(localStorage.getItem('likedCars') || '[]');
    const bookmarkedCars = JSON.parse(localStorage.getItem('bookmarkedCars') || '[]');
    setIsLiked(likedCars.includes(id));
    setIsBookmarked(bookmarkedCars.includes(id));
  }, [id]);

  const handleRentNow = (e) => {
    e.stopPropagation(); // Prevent card click when button is clicked
    navigate(`/car-details/${id}`, {
      state: {
        id,
        title,
        price,
        location,
        rating,
        seats,
        image: carImage,
        make,
        model,
        description: `Experience the perfect blend of luxury and performance with this ${title}. Ideal for city driving and long journeys.`
      }
    });
  };

  const handleCardClick = () => {
    navigate(`/car-details/${id}`, {
      state: {
        id,
        title,
        price,
        location,
        rating,
        seats,
        image: carImage,
        make,
        model,
        description: `Experience the perfect blend of luxury and performance with this ${title}. Ideal for city driving and long journeys.`
      }
    });
  };

  const handleLikeClick = (e) => {
    e.stopPropagation();
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);

    // Update localStorage
    const likedCars = JSON.parse(localStorage.getItem('likedCars') || '[]');
    if (newLikedState) {
      likedCars.push(id);
    } else {
      const index = likedCars.indexOf(id);
      if (index > -1) likedCars.splice(index, 1);
    }
    localStorage.setItem('likedCars', JSON.stringify(likedCars));
  };

  const handleBookmarkClick = (e) => {
    e.stopPropagation();
    const newBookmarkedState = !isBookmarked;
    setIsBookmarked(newBookmarkedState);

    // Update localStorage
    const bookmarkedCars = JSON.parse(localStorage.getItem('bookmarkedCars') || '[]');
    if (newBookmarkedState) {
      bookmarkedCars.push(id);
    } else {
      const index = bookmarkedCars.indexOf(id);
      if (index > -1) bookmarkedCars.splice(index, 1);
    }
    localStorage.setItem('bookmarkedCars', JSON.stringify(bookmarkedCars));
  };

  const handleShareClick = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: `${title} - Car Rental`,
        text: `Check out this ${title} for rent at $${price}/day`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    setShowQuickView(true);
  };

  return (
    <div
      className="card-hover bg-white rounded-2xl shadow-md overflow-hidden animate-fadeIn group"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse flex items-center justify-center">
            <Eye className="h-8 w-8 text-gray-400" />
          </div>
        )}
        <img
          src={carImage}
          alt={title}
          className={`w-full h-full object-cover transform transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
            setImageLoaded(true);
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

        {/* Top Right - Rating */}
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-semibold text-gray-800">{rating}</span>
          </div>
        </div>

        {/* Top Left - Action Buttons */}
        <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
          <button
            onClick={handleLikeClick}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
              isLiked
                ? 'bg-red-500 text-white shadow-lg'
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
            }`}
            title={isLiked ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handleBookmarkClick}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
              isBookmarked
                ? 'bg-blue-500 text-white shadow-lg'
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-blue-500'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark this car'}
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handleShareClick}
            className="p-2 rounded-full bg-white/80 text-gray-600 hover:bg-white hover:text-green-500 backdrop-blur-sm transition-all duration-300"
            title="Share this car"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {/* Bottom Overlay - Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-800">Quick Actions</span>
              <Eye className="h-4 w-4 text-blue-600" />
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handleQuickView}
                className="flex-1 bg-blue-100 text-blue-700 px-3 py-1 rounded text-xs font-medium hover:bg-blue-200 transition-colors"
              >
                Quick View
              </button>
              <button
                onClick={handleRentNow}
                className="flex-1 bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-medium hover:bg-green-200 transition-colors"
              >
                Rent Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Title and Make */}
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </h3>
          {make && make !== title && (
            <p className="text-sm text-gray-500 font-medium">{make} {model}</p>
          )}
        </div>

        {/* Location */}
        <div className="flex items-center space-x-2 text-gray-600">
          <MapPin className="h-4 w-4 text-blue-500" />
          <span className="text-sm font-medium">{location}</span>
        </div>

        {/* Features */}
        <div className="flex items-center justify-between py-3 border-y border-gray-100">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-blue-500" />
            <span className="text-sm text-gray-700 font-medium">{seats} seats</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-green-500" />
            <span className="text-sm text-green-600 font-medium">Available</span>
          </div>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-1">
            <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Price per day</p>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-bold text-gradient">
                ${price}
              </span>
              <span className="text-sm text-gray-500 font-medium">/day</span>
            </div>
          </div>
          <button
            onClick={handleRentNow}
            className="btn-primary flex items-center space-x-2 shadow-glow"
          >
            <span>Rent Now</span>
          </button>
        </div>

        {/* Enhanced Info Bar */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 mt-4">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-blue-600 font-medium">✓ Free Cancellation</span>
            <span className="text-indigo-600 font-medium">✓ Instant Booking</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-green-600 font-medium">✓ Full Insurance</span>
            <span className="text-purple-600 font-medium">✓ 24/7 Support</span>
          </div>
        </div>

        {/* User Interaction Indicators */}
        {(isLiked || isBookmarked) && (
          <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-gray-100">
            {isLiked && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-red-100 text-red-700">
                <Heart className="h-3 w-3 mr-1 fill-current" />
                Liked
              </span>
            )}
            {isBookmarked && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
                <Bookmark className="h-3 w-3 mr-1 fill-current" />
                Saved
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarCard;
