import CarCard from './CarCard';

const CarListing = ({ cars }) => {
  if (!cars || cars.length === 0) {
    return (
      <div className="mt-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Available Cars</h2>
        <div className="text-center py-16">
          <div className="animate-bounce-gentle">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
              <span className="text-4xl">🚗</span>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No cars available</h3>
          <p className="text-gray-500">Try adjusting your search criteria or check back later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-800">Available Cars</h2>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
          {cars.length} car{cars.length !== 1 ? 's' : ''} found
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {cars.map((car, index) => (
          <div key={car._id} className="animate-slideUp" style={{ animationDelay: `${index * 0.1}s` }}>
            <CarCard
              id={car._id}
              title={car.make || car.title || 'Premium Car'}
              make={car.make}
              model={car.model}
              price={car.price}
              location={car.location}
              rating={car.rating || 4.5}
              seats={car.Seats || car.seats || 4}
              image={car.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CarListing;
