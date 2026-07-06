import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/home');
    }
  }, [isAuthenticated, navigate]);


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/api/login', {
        email,
        password,
      });

      if (response.status === 200) {
        const userId = response.data.id;
        login('dummy-token');
        localStorage.setItem('email', email);
        localStorage.setItem('userId', userId);
        localStorage.setItem('userDetails', JSON.stringify({
          id: userId,
          email: email,
          loginTime: new Date().toISOString()
        }));
        navigate('/home', {
          state: {
            user: {
              id: userId,
              email: email,
            }
          }
        });
      }

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Network error. Please check your connection and try again.';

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
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-bounce-gentle"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-32 left-32 w-20 h-20 bg-indigo-200 rounded-full opacity-20 animate-bounce-gentle" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-5xl w-full flex bg-white rounded-3xl shadow-2xl overflow-hidden relative z-10">
        {/* Left Side - Login Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-12">
          <div className="text-center mb-8 animate-slideUp">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl text-white font-bold">CR</span>
            </div>
            <h2 className="text-4xl font-bold text-gradient mb-2">Welcome Back!</h2>
            <p className="text-gray-600 text-lg">Sign in to access your premium car rental experience</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <button type="button" className="text-sm text-blue-600 hover:text-blue-500">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="btn-primary w-full flex justify-center items-center space-x-2 text-lg">
              <span>Sign in</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <div className="text-center">
              <p className="text-gray-600 mb-4">Don't have an account?</p>
              <button
                type="button"
                onClick={() => navigate('/signup')}
                className="btn-secondary w-full"
              >
                Create New Account
              </button>
            </div>
          </form>
        </div>

        {/* Right Side - Welcome Image/Banner */}
        <div className="hidden md:block w-1/2 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 p-12 text-white relative overflow-hidden">
          <div className="relative z-10 h-full flex flex-col justify-center">
            <div className="animate-slideUp">
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Premium Car Rental Experience
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Discover luxury, comfort, and reliability with our premium fleet.
                Your journey begins with the perfect car.
              </p>

              {/* Features */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="text-lg">24/7 Customer Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <Lock className="h-4 w-4" />
                  </div>
                  <span className="text-lg">Secure & Trusted Platform</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-sm">🚗</span>
                  </div>
                  <span className="text-lg">500+ Premium Vehicles</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-blue-200">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">4.9★</div>
                  <div className="text-blue-200">Average Rating</div>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
          <div className="absolute top-1/2 right-10 w-32 h-32 bg-white/5 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
