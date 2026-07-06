import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Heart, Bookmark, Calendar, Car } from 'lucide-react';

const UserDashboard = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [likedCars, setLikedCars] = useState([]);
  const [bookmarkedCars, setBookmarkedCars] = useState([]);
  const [rentalHistory, setRentalHistory] = useState([]);

  useEffect(() => {
    // Load user details from localStorage
    const storedUserDetails = localStorage.getItem('userDetails');
    if (storedUserDetails) {
      setUserDetails(JSON.parse(storedUserDetails));
    }

    // Load liked cars
    const storedLikedCars = localStorage.getItem('likedCars');
    if (storedLikedCars) {
      setLikedCars(JSON.parse(storedLikedCars));
    }

    // Load bookmarked cars
    const storedBookmarkedCars = localStorage.getItem('bookmarkedCars');
    if (storedBookmarkedCars) {
      setBookmarkedCars(JSON.parse(storedBookmarkedCars));
    }

    // Load rental history (mock data for now)
    const mockRentalHistory = [
      {
        id: 1,
        carName: 'BMW X5',
        date: '2024-01-15',
        duration: '3 days',
        amount: '$450',
        status: 'Completed'
      },
      {
        id: 2,
        carName: 'Mercedes C-Class',
        date: '2024-01-10',
        duration: '2 days',
        amount: '$320',
        status: 'Completed'
      }
    ];
    setRentalHistory(mockRentalHistory);
  }, []);

  if (!userDetails) {
    return (
      <div className="min-h-screen bg-gradient-primary flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
            <User className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No User Data Found</h2>
          <p className="text-gray-600">Please log in to view your dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-primary py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient mb-2">User Dashboard</h1>
          <p className="text-gray-600">Manage your car rental experience</p>
        </div>

        {/* User Profile Card */}
        <div className="glass-effect rounded-2xl p-8 mb-8 animate-fadeIn">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{userDetails.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Mail className="h-4 w-4" />
                  <span>{userDetails.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{userDetails.phone}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{userDetails.address}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Member since {new Date(userDetails.signupTime || userDetails.loginTime).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-effect rounded-xl p-6 text-center animate-slideUp">
            <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{likedCars.length}</div>
            <div className="text-gray-600">Liked Cars</div>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <Bookmark className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{bookmarkedCars.length}</div>
            <div className="text-gray-600">Bookmarked</div>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <Car className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">{rentalHistory.length}</div>
            <div className="text-gray-600">Rentals</div>
          </div>
          <div className="glass-effect rounded-xl p-6 text-center animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <Calendar className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-800">0</div>
            <div className="text-gray-600">Active Bookings</div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Rental History */}
          <div className="glass-effect rounded-2xl p-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Car className="h-5 w-5 mr-2 text-blue-600" />
              Rental History
            </h3>
            {rentalHistory.length > 0 ? (
              <div className="space-y-4">
                {rentalHistory.map((rental) => (
                  <div key={rental.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{rental.carName}</h4>
                      <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded">
                        {rental.status}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Date: {rental.date}</p>
                      <p>Duration: {rental.duration}</p>
                      <p>Amount: {rental.amount}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No rental history yet</p>
            )}
          </div>

          {/* Preferences */}
          <div className="glass-effect rounded-2xl p-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Heart className="h-5 w-5 mr-2 text-red-600" />
              Your Preferences
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Liked Cars</span>
                <span className="font-semibold text-blue-600">{likedCars.length} cars</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Bookmarked Cars</span>
                <span className="font-semibold text-blue-600">{bookmarkedCars.length} cars</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Preferred Location</span>
                <span className="font-semibold text-blue-600">{userDetails.address}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Account Type</span>
                <span className="font-semibold text-blue-600">Premium Member</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
