import { useEffect, useState } from 'react';
import Hero from './Hero';
import CarListing from './CarListing';
import LoadingSpinner from './LoadingSpinner';

function Home() {
  const [cars, setCars] = useState([]);
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleSearch = (location, date) => {
    setLocation(location);
    setDate(date);
    const filteredCars = cars.filter(car =>
      car.location.toLowerCase().includes(location.toLowerCase())
    );
    setCars(filteredCars);
    console.log('Searching for cars in:', location, 'on:', date);
    console.log('Filtered Cars:', filteredCars); // Log the filtered cars
  };

  useEffect(() => {
      const fetchCars = async () => {
        try {
          setLoading(true);
          setError(null);
          const response = await fetch('https://backend-car-9baw.onrender.com/api/cars');
          if (response.ok) {
            const data = await response.json();
            setCars(data);
          } else {
            setError('Failed to fetch cars. Please try again.');
          }
        } catch (error) {
          setError('Network error. Please check your connection and try again.');
          console.error('Error fetching cars:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchCars();
    }, []);

  return (
    <div className="min-h-screen bg-gradient-primary">
      <Hero onSearch={handleSearch} />
      <div className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <LoadingSpinner message="Loading premium cars for you..." />
        ) : error ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">⚠️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Oops! Something went wrong</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary"
            >
              Try Again
            </button>
          </div>
        ) : (
          <CarListing cars={cars} />
        )}
      </div>
    </div>
  );
}

export default Home;
