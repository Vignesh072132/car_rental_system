import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Simple Login Component
const SimpleLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:4000/api/login', {
        email,
        password,
      });

      if (response.status === 200) {
        // Store user data
        localStorage.setItem('email', email);
        localStorage.setItem('userId', response.data.id);
        localStorage.setItem('userDetails', JSON.stringify({
          id: response.data.id,
          email: email,
          loginTime: new Date().toISOString()
        }));

        // Navigate to home
        navigate('/home');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Invalid email or password';

      // If user doesn't exist, suggest signup
      if (errorMessage.includes('User not found') || errorMessage.includes('Invalid email')) {
        const shouldSignup = window.confirm(
          `No account found with email: ${email}\n\nWould you like to create a new account?`
        );
        if (shouldSignup) {
          navigate('/signup', { state: { email } });
          return;
        }
      }

      alert(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600 mb-2">🚗 Car Rental</h1>
          <p className="text-gray-600">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Don&apos;t have an account?
          <span
            onClick={() => navigate('/signup')}
            className="text-blue-600 cursor-pointer hover:underline ml-1"
          >
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

// Simple Signup Component
const SimpleSignup = () => {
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
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    console.log('Starting signup process...', formData);

    try {
      console.log('Sending request to backend...');
      const response = await axios.post('http://localhost:4000/api/createuser', {
        email: formData.email,
        username: formData.username,
        password: formData.password,
        phoneNumber: formData.phone,
        userAddress: formData.address,
      }, {
        timeout: 30000, // 30 second timeout
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('Response received:', response);

      if (response.status === 201) {
        console.log('Account created successfully');
        // Store user data
        localStorage.setItem('email', formData.email);
        localStorage.setItem('userId', response.data.id);
        localStorage.setItem('userDetails', JSON.stringify({
          id: response.data.id,
          name: formData.username,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          signupTime: new Date().toISOString()
        }));

        alert('Account created successfully!');
        navigate('/home');
      } else {
        console.log('Unexpected response status:', response.status);
        alert('Unexpected response from server. Please try again.');
      }
    } catch (error) {
      console.error('Signup error:', error);
      console.error('Error response:', error.response);

      let errorMsg = 'Error creating account. Please try again.';

      if (error.response) {
        // Server responded with error status
        errorMsg = error.response.data?.message || `Server error: ${error.response.status}`;
      } else if (error.request) {
        // Request was made but no response received
        errorMsg = 'Network error. Please check your connection and try again.';
      } else {
        // Something else happened
        errorMsg = error.message || 'Unknown error occurred.';
      }

      alert(errorMsg);
    } finally {
      console.log('Signup process completed');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purple-600 mb-2">🚗 Create Account</h1>
          <p className="text-gray-600">Join our car rental community</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Enter your address"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              placeholder="Create a password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-purple-600 text-white p-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </button>

          {isLoading && (
            <button
              type="button"
              onClick={() => {
                // Skip backend and create local account
                localStorage.setItem('email', formData.email);
                localStorage.setItem('userId', 'local_' + Date.now());
                localStorage.setItem('userDetails', JSON.stringify({
                  id: 'local_' + Date.now(),
                  name: formData.username,
                  email: formData.email,
                  phone: formData.phone,
                  address: formData.address,
                  signupTime: new Date().toISOString(),
                  isLocal: true
                }));
                setIsLoading(false);
                alert('Account created locally! (Backend may be slow)');
                navigate('/home');
              }}
              className="w-full bg-gray-500 text-white p-2 rounded-lg hover:bg-gray-600 transition-colors text-sm mt-2"
            >
              Skip Backend & Continue Locally
            </button>
          )}
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?
          <span
            onClick={() => navigate('/')}
            className="text-purple-600 cursor-pointer hover:underline ml-1"
          >
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
};

// Simple Home Component
const SimpleHome = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('https://backend-car-9baw.onrender.com/api/cars');
        if (response.ok) {
          const data = await response.json();
          setCars(data);
        }
      } catch (error) {
        console.error('Error fetching cars:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  const userDetails = JSON.parse(localStorage.getItem('userDetails') || '{}');

  const handleRentNow = (car) => {
    // Simple rental confirmation
    const startDate = prompt('Enter start date (YYYY-MM-DD):');
    const endDate = prompt('Enter end date (YYYY-MM-DD):');

    if (startDate && endDate) {
      const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
      const dailyPriceINR = Math.round(car.price * 83.50);
      const totalCost = dailyPriceINR * days;
      const gst = Math.round(totalCost * 0.18);
      const finalTotal = totalCost + gst;

      const confirmed = confirm(
        `Rental Summary:\n\n` +
        `Car: ${car.make}\n` +
        `Duration: ${days} days (${startDate} to ${endDate})\n` +
        `Daily Rate: ₹${dailyPriceINR.toLocaleString('en-IN')}\n` +
        `Subtotal: ₹${totalCost.toLocaleString('en-IN')}\n` +
        `GST (18%): ₹${gst.toLocaleString('en-IN')}\n` +
        `Total: ₹${finalTotal.toLocaleString('en-IN')}\n\n` +
        `Confirm booking?`
      );

      if (confirmed) {
        const bookingId = 'BK' + Date.now();

        // Store rental in localStorage
        const rental = {
          bookingId,
          carId: car._id,
          carName: car.make,
          startDate,
          endDate,
          days,
          dailyRate: dailyPriceINR,
          total: finalTotal,
          bookingDate: new Date().toISOString()
        };

        const existingRentals = JSON.parse(localStorage.getItem('userRentals') || '[]');
        existingRentals.push(rental);
        localStorage.setItem('userRentals', JSON.stringify(existingRentals));

        alert(`🎉 Booking Confirmed!\n\nBooking ID: ${bookingId}\nTotal Amount: ₹${finalTotal.toLocaleString('en-IN')}\n\nThank you for choosing our service!`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-green-600">🚗 Car Rental</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {userDetails.name || userDetails.email}</span>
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
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Available Cars</h2>
          <p className="text-gray-600">Choose from our premium collection</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Loading cars...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => {
              // Enhanced car image mapping with specific models
              const getCarImage = (make) => {
                const makeKey = make.toLowerCase();

                // Specific car models with exact images
                // Chevrolet Camaro - American muscle car (Updated from Swift)
                if (makeKey.includes('camaro') || makeKey.includes('chevrolet camaro')) return 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Mercedes-Benz AMG - High-performance luxury (Updated from Baleno)
                if (makeKey.includes('mercedes-benz amg') || makeKey.includes('amg')) return 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Skoda Slavia - Premium sedan
                if (makeKey.includes('slavia')) return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // BMW - Verified BMW photo
                if (makeKey.includes('bmw')) return 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Mercedes - Verified Mercedes photo (includes AMG models)
                if (makeKey.includes('mercedes') || makeKey.includes('benze')) return 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Audi - Verified Audi photo
                if (makeKey.includes('audi')) return 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Toyota - Verified Toyota photo
                if (makeKey.includes('toyota')) return 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Honda - Verified Honda photo
                if (makeKey.includes('honda')) return 'https://images.unsplash.com/photo-1606611013875-7afd2c2e6b8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Ford - Verified Ford photo
                if (makeKey.includes('ford')) return 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Hyundai - Verified Hyundai photo
                if (makeKey.includes('hyundai')) return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Maruti/Baleno - Indian car photo
                if (makeKey.includes('maruti') || makeKey.includes('baleno')) return 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Ferrari - Sports car photo
                if (makeKey.includes('ferrari')) return 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Lamborghini - Supercar photo
                if (makeKey.includes('lamborghini')) return 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Porsche - Sports car photo
                if (makeKey.includes('porsche')) return 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Tesla - Electric car photo
                if (makeKey.includes('tesla')) return 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Nissan - Japanese car photo
                if (makeKey.includes('nissan')) return 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Volkswagen/Skoda - German car photo
                if (makeKey.includes('volkswagen') || makeKey.includes('vw') || makeKey.includes('skoda')) return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Chevrolet - American car photo (includes Camaro)
                if (makeKey.includes('chevrolet')) return 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Kia - Korean car photo
                if (makeKey.includes('kia')) return 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

                // Default fallback for any car
                return 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
              };

              // Convert USD to INR (approximate rate: 1 USD = 83.50 INR)
              const convertToINR = (usdPrice) => {
                const inrAmount = Math.round(usdPrice * 83.50);
                return `₹${inrAmount.toLocaleString('en-IN')}`;
              };

              const carImage = getCarImage(car.make);
              const priceINR = convertToINR(car.price);

              return (
                <div key={car._id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  {/* Car Image */}
                  <div className="h-48 relative overflow-hidden">
                    <img
                      src={carImage}
                      alt={car.make}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                      <span className="text-sm font-semibold text-gray-800">⭐ 4.5</span>
                    </div>
                  </div>

                  {/* Car Details */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{car.make}</h3>
                    <div className="space-y-2 mb-4">
                      <p className="text-gray-600 flex items-center">
                        <span className="mr-2">📍</span> {car.location}
                      </p>
                      <p className="text-gray-600 flex items-center">
                        <span className="mr-2">👥</span> {car.Seats} seats
                      </p>
                      <p className="text-gray-600 flex items-center">
                        <span className="mr-2">⚡</span> Automatic
                      </p>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">AC</span>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">GPS</span>
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs">Bluetooth</span>
                    </div>

                    {/* Price and Action */}
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-bold text-green-600">{priceINR}</span>
                        <span className="text-gray-500 text-sm">/day</span>
                      </div>
                      <button
                        onClick={() => handleRentNow(car)}
                        className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-lg hover:shadow-xl"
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

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SimpleLogin />} />
        <Route path="/signup" element={<SimpleSignup />} />
        <Route path="/home" element={<SimpleHome />} />
      </Routes>
    </Router>
  );
};

export default App;
