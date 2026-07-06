import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Moon, Sun, Heart, Star, Car, Sparkles } from 'lucide-react';
import Logo from './components/Logo';

// Theme Toggle Component
const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-700" />}
    </button>
  );
};

// Enhanced Login Component
const EnhancedLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('/api/login', { email, password });

      if (response.status === 200) {
        console.log('Login response:', response.data);
        localStorage.setItem('email', email);
        localStorage.setItem('userId', response.data.id);
        localStorage.setItem('userDetails', JSON.stringify(response.data.user || { email, username: email }));
        navigate('/home');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Invalid credentials';
      if (errorMessage.includes('User not found')) {
        if (window.confirm(`No account found. Create one?`)) {
          navigate('/signup', { state: { email } });
        }
      } else {
        alert(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cars-pattern dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>
      
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-md transition-all relative z-10 animate-fadeIn border border-white/20">
        <div className="text-center mb-8 animate-slideUp">
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-bold text-gradient mb-2">Car Rental</h1>
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-semibold disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Signing In...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
          Don't have an account?
          <span onClick={() => navigate('/signup')} className="text-blue-600 dark:text-blue-400 cursor-pointer hover:underline ml-1">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

// Enhanced Signup Component
const EnhancedSignup = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    phone: '',
    address: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      console.log('Creating account with:', formData);
      const response = await axios.post('/api/createuser', {
        email: formData.email,
        username: formData.username,
        password: formData.password,
        phoneNumber: formData.phone,
        userAddress: formData.address,
      });

      console.log('Signup response:', response.data);

      if (response.status === 201) {
        localStorage.setItem('email', formData.email);
        localStorage.setItem('userId', response.data.id);
        localStorage.setItem('userDetails', JSON.stringify(response.data.user || { email: formData.email, username: formData.username }));
        alert('Account created successfully!');
        navigate('/home');
      }
    } catch (error) {
      console.error('Signup error:', error);
      console.error('Error response:', error.response);
      const errorMsg = error.response?.data?.message || error.message || 'Error creating account';
      alert(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-cars-pattern dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 transition-colors relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="absolute top-4 right-4 z-20">
        <ThemeToggle />
      </div>
      
      <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 w-full max-w-md transition-all relative z-10 animate-fadeIn border border-white/20">
        <div className="text-center mb-8 animate-slideUp">
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">Create Account</h1>
          <p className="text-gray-600 dark:text-gray-300 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Join our car rental community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Enter your address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              placeholder="Create a password (min 6 characters)"
              required
              minLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Creating Account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
          Already have an account?
          <span onClick={() => navigate('/')} className="text-purple-600 dark:text-purple-400 cursor-pointer hover:underline ml-1">
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

// Enhanced Home Component with Favorites
const EnhancedHome = () => {
  const [cars, setCars] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const navigate = useNavigate();

  const getUserDetails = () => {
    try {
      const details = localStorage.getItem('userDetails');
      if (!details || details === 'undefined') {
        return {};
      }
      return JSON.parse(details);
    } catch (error) {
      return {};
    }
  };

  const userDetails = getUserDetails();
  const userId = localStorage.getItem('userId') || '';

  useEffect(() => {
    fetchCars();
    if (userId) {
      fetchFavorites();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchCars = async () => {
    try {
      console.log('Fetching cars...');
      const response = await axios.get('/api/cars');
      console.log('Cars fetched:', response.data);
      setCars(response.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await axios.get(`/api/favorites/${userId}`);
      if (response.data.favorites) {
        setFavorites(response.data.favorites.map(f => f.carId));
      }
    } catch (error) {
      console.error('Error fetching favorites:', error);
      setFavorites([]);
    }
  };

  const toggleFavorite = async (carId) => {
    try {
      if (favorites.includes(carId)) {
        await axios.delete(`/api/favorites/${userId}/${carId}`);
        setFavorites(favorites.filter(id => id !== carId));
      } else {
        await axios.post('/api/favorites', { userId, carId });
        setFavorites([...favorites, carId]);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  const displayedCars = showFavoritesOnly 
    ? cars.filter(car => favorites.includes(car._id))
    : cars;

  return (
    <div className="min-h-screen bg-cars-pattern dark:from-gray-900 dark:to-gray-800 transition-colors relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl shadow-lg p-4 transition-all relative z-10 border-b border-white/20">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Car Rental</h1>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button
              onClick={() => navigate('/history')}
              className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              📜 History
            </button>
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                showFavoritesOnly 
                  ? 'bg-red-500 text-white' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              <Heart className="w-5 h-5 inline mr-1" />
              {showFavoritesOnly ? 'All Cars' : 'Favorites'}
            </button>
            <span className="text-gray-600 dark:text-gray-300">Welcome, {userDetails.username || userDetails.email}</span>
            <button
              onClick={() => {
                localStorage.clear();
                navigate('/');
              }}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
            {showFavoritesOnly ? 'Your Favorite Cars' : 'Available Cars'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Choose from our premium collection</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading cars...</p>
          </div>
        ) : displayedCars.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-600 dark:text-gray-400">No cars available</p>
            <p className="text-gray-500 dark:text-gray-500 mt-2">Please run: npm run seed</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCars.map((car) => {
              const isFavorite = favorites.includes(car._id);
              const priceINR = Math.round(car.price * 83.50);
              
              const getCarImage = (make) => {
                const name = make.toLowerCase();
                if (name.includes('bmw')) return 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80';
                if (name.includes('mercedes') || name.includes('amg')) return 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80';
                if (name.includes('audi')) return 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80';
                if (name.includes('toyota')) return 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80';
                if (name.includes('honda')) return 'https://images.unsplash.com/photo-1606611013875-7afd2c2e6b8e?w=800&q=80';
                if (name.includes('hyundai')) return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80';
                if (name.includes('maruti') || name.includes('swift')) return 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80';
                if (name.includes('skoda') || name.includes('slavia')) return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80';
                if (name.includes('camaro') || name.includes('chevrolet')) return 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&q=80';
                if (name.includes('tesla')) return 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80';
                if (name.includes('porsche')) return 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80';
                if (name.includes('ford') || name.includes('mustang')) return 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80';
                if (name.includes('kia')) return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80';
                if (name.includes('nissan')) return 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&q=80';
                if (name.includes('volkswagen')) return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80';
                return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80';
              };

              return (
                <div key={car._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="h-48 relative overflow-hidden">
                    <img 
                      src={getCarImage(car.make)} 
                      alt={car.make}
                      className="w-full h-full object-cover"
                      onError={(e) => e.target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'}
                    />
                    <button
                      onClick={() => toggleFavorite(car._id)}
                      className="absolute top-4 right-4 bg-white dark:bg-gray-700 p-2 rounded-full hover:scale-110 transition-transform shadow-lg"
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                    </button>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{car.make}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 dark:text-gray-400">📍 {car.location}</p>
                      <p className="text-gray-600 dark:text-gray-400">👥 {car.Seats} seats</p>
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="ml-1 text-gray-600 dark:text-gray-400">{car.rating || '4.5'}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-bold text-green-600 dark:text-green-400">₹{priceINR.toLocaleString('en-IN')}</span>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">/day</span>
                      </div>
                      <button 
                        onClick={() => navigate('/rent', { state: { car } })}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold"
                      >
                        Rent Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

// Rent Details Page
const RentDetailsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { car } = location.state || {};
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    pickupTime: '10:00',
    dropoffTime: '10:00',
    licenseNumber: '',
    phoneNumber: ''
  });
  const [totalCost, setTotalCost] = useState(0);

  const userDetails = JSON.parse(localStorage.getItem('userDetails') || '{}');

  useEffect(() => {
    if (!car) {
      navigate('/home');
    }
  }, [car, navigate]);

  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const days = Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24));
      if (days > 0) {
        const dailyRate = Math.round(car.price * 83.50);
        const subtotal = dailyRate * days;
        const gst = Math.round(subtotal * 0.18);
        setTotalCost(subtotal + gst);
      }
    }
  }, [formData.startDate, formData.endDate, car]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const days = Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24));
    
    if (days <= 0) {
      alert('End date must be after start date');
      return;
    }

    const userId = localStorage.getItem('userId');
    const bookingData = {
      name: userDetails.username,
      phoneNumber: formData.phoneNumber,
      email: userDetails.email,
      licenseNumber: formData.licenseNumber,
      aadharNumber: '',
      amount: totalCost,
      carname: car.make,
      startDate: formData.startDate,
      endDate: formData.endDate,
      pickupTime: formData.pickupTime,
      dropoffTime: formData.dropoffTime,
      userId
    };

    navigate('/payment', { state: { bookingData, car, totalCost } });
  };

  if (!car) return null;

  const days = formData.startDate && formData.endDate 
    ? Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))
    : 0;
  const dailyRate = Math.round(car.price * 83.50);
  const subtotal = dailyRate * days;
  const gst = Math.round(subtotal * 0.18);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={() => navigate('/home')}
          className="mb-6 text-blue-600 dark:text-blue-400 hover:underline flex items-center"
        >
          ← Back to Cars
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            {/* Car Image */}
            <div className="md:w-1/2 h-64 md:h-auto">
              <img
                src={car.image || 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'}
                alt={car.make}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Car Details */}
            <div className="md:w-1/2 p-8">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">{car.make}</h1>
              <div className="space-y-3 mb-6">
                <p className="text-gray-600 dark:text-gray-400 flex items-center">
                  <span className="mr-2">📍</span> {car.location}
                </p>
                <p className="text-gray-600 dark:text-gray-400 flex items-center">
                  <span className="mr-2">👥</span> {car.Seats} seats
                </p>
                <p className="text-gray-600 dark:text-gray-400 flex items-center">
                  <span className="mr-2">⭐</span> {car.rating} rating
                </p>
                <p className="text-gray-600 dark:text-gray-400 flex items-center">
                  <span className="mr-2">⚡</span> {car.mileage} km/l
                </p>
              </div>
              <div className="bg-green-50 dark:bg-gray-700 p-4 rounded-lg">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  ₹{dailyRate.toLocaleString('en-IN')}
                  <span className="text-sm text-gray-600 dark:text-gray-400">/day</span>
                </p>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="p-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Rental Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Start Date</label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">End Date</label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    min={formData.startDate || new Date().toISOString().split('T')[0]}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Pickup Time</label>
                  <input
                    type="time"
                    name="pickupTime"
                    value={formData.pickupTime}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Dropoff Time</label>
                  <input
                    type="time"
                    name="dropoffTime"
                    value={formData.dropoffTime}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">License Number</label>
                  <input
                    type="text"
                    name="licenseNumber"
                    value={formData.licenseNumber}
                    onChange={handleChange}
                    placeholder="DL-1234567890"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="+91-9876543210"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
              </div>

              {/* Cost Summary */}
              {days > 0 && (
                <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg space-y-3">
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Cost Summary</h3>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Daily Rate:</span>
                    <span>₹{dailyRate.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Number of Days:</span>
                    <span>{days}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal:</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>GST (18%):</span>
                    <span>₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="border-t border-gray-300 dark:border-gray-600 pt-3 flex justify-between text-xl font-bold text-gray-800 dark:text-white">
                    <span>Total:</span>
                    <span className="text-green-600 dark:text-green-400">₹{totalCost.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors font-semibold text-lg"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// Payment Page
const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { bookingData, car, totalCost } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(() => {
    if (!bookingData) {
      navigate('/home');
    }
  }, [bookingData, navigate]);

  const handlePayment = async (e) => {
    e.preventDefault();
    
    const userId = localStorage.getItem('userId');
    const historyItem = {
      car: car.make,
      startDate: bookingData.startDate,
      endDate: bookingData.endDate,
      amount: totalCost,
      paymentMethod,
      status: 'Confirmed',
      userId
    };

    try {
      await axios.post('/api/bookings', {
        ...bookingData,
        userId,
        paymentMethod,
        status: 'Confirmed'
      });

      alert(`Payment Successful!\n\nAmount: ₹${totalCost.toLocaleString('en-IN')}\nCar: ${car.make}\n\nBooking Confirmed!`);
      navigate('/home');
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
    }
  };

  if (!bookingData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 transition-colors py-8">
      <div className="max-w-4xl mx-auto px-4">
        <button
          onClick={() => navigate('/home')}
          className="mb-6 text-purple-600 dark:text-purple-400 hover:underline flex items-center"
        >
          ← Back to Home
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">Payment Details</h1>

          {/* Booking Summary */}
          <div className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg mb-8">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Booking Summary</h2>
            <div className="space-y-2 text-gray-600 dark:text-gray-400">
              <p><strong>Car:</strong> {car.make}</p>
              <p><strong>Pickup:</strong> {bookingData.startDate} at {bookingData.pickupTime}</p>
              <p><strong>Dropoff:</strong> {bookingData.endDate} at {bookingData.dropoffTime}</p>
              <p><strong>Location:</strong> {car.location}</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 pt-4">
                Total: ₹{totalCost.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Payment Method Selection */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Select Payment Method</h2>
            <div className="grid grid-cols-3 gap-4">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-900'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <p className="text-2xl mb-2">💳</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white">Card</p>
              </button>
              <button
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === 'upi'
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-900'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <p className="text-2xl mb-2">📱</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white">UPI</p>
              </button>
              <button
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  paymentMethod === 'cash'
                    ? 'border-purple-600 bg-purple-50 dark:bg-purple-900'
                    : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <p className="text-2xl mb-2">💵</p>
                <p className="text-sm font-medium text-gray-800 dark:text-white">Cash</p>
              </button>
            </div>
          </div>

          {/* Payment Form */}
          <form onSubmit={handlePayment}>
            {paymentMethod === 'card' && (
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.cardNumber}
                    onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Cardholder Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={cardDetails.cardName}
                    onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardDetails.expiryDate}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiryDate: e.target.value })}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">UPI ID</label>
                <input
                  type="text"
                  placeholder="yourname@upi"
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
            )}

            {paymentMethod === 'cash' && (
              <div className="mb-8 p-4 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
                <p className="text-gray-700 dark:text-gray-300">
                  ⚠️ Please pay cash at the pickup location
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold text-lg"
            >
              Pay ₹{totalCost.toLocaleString('en-IN')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

// History Page
const HistoryPage = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get(`/api/bookings/user/${userId}`);
        setHistory(response.data.bookings || []);
      } catch (error) {
        console.error('Error fetching history:', error);
        setHistory([]);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchHistory();
    } else {
      setLoading(false);
    }
  }, [userId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 transition-colors">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-orange-600 dark:text-orange-400">📜 Rental History</h1>
          <button
            onClick={() => navigate('/home')}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading history...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-600 dark:text-gray-400">No rental history yet</p>
            <button
              onClick={() => navigate('/home')}
              className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Browse Cars
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((rental) => (
              <div key={rental._id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{rental.carname}</h3>
                    <div className="space-y-1 text-gray-600 dark:text-gray-400">
                      <p><strong>Pickup:</strong> {rental.startDate} at {rental.pickupTime}</p>
                      <p><strong>Dropoff:</strong> {rental.endDate} at {rental.dropoffTime}</p>
                      <p><strong>Payment:</strong> {rental.paymentMethod?.toUpperCase() || 'N/A'}</p>
                      <p><strong>Booked on:</strong> {new Date(rental.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                      ₹{rental.amount.toLocaleString('en-IN')}
                    </p>
                    <span className="inline-block mt-2 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                      {rental.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const AppContent = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EnhancedLogin />} />
        <Route path="/signup" element={<EnhancedSignup />} />
        <Route path="/home" element={<EnhancedHome />} />
        <Route path="/rent" element={<RentDetailsPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </Router>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
