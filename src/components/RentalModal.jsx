import { useState } from 'react';
import { X, Calendar, MapPin, Users, Car, CreditCard, CheckCircle } from 'lucide-react';
import { calculateRentalCost } from '../utils/currency';

const RentalModal = ({ car, isOpen, onClose, onConfirm }) => {
  const [rentalData, setRentalData] = useState({
    startDate: '',
    endDate: '',
    pickupLocation: car?.location || '',
    dropoffLocation: car?.location || '',
    driverRequired: false,
    insurance: true
  });
  const [step, setStep] = useState(1); // 1: Details, 2: Confirmation, 3: Success
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen || !car) return null;

  const calculateDays = () => {
    if (!rentalData.startDate || !rentalData.endDate) return 1;
    const start = new Date(rentalData.startDate);
    const end = new Date(rentalData.endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays || 1;
  };

  const days = calculateDays();
  const costBreakdown = calculateRentalCost(car.price, days);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setRentalData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNext = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      handleConfirmRental();
    }
  };

  const handleConfirmRental = async () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const rentalDetails = {
        carId: car._id,
        carName: car.make,
        ...rentalData,
        days: days,
        cost: costBreakdown,
        bookingId: 'BK' + Date.now(),
        bookingDate: new Date().toISOString()
      };
      
      // Store rental in localStorage
      const existingRentals = JSON.parse(localStorage.getItem('userRentals') || '[]');
      existingRentals.push(rentalDetails);
      localStorage.setItem('userRentals', JSON.stringify(existingRentals));
      
      setIsLoading(false);
      setStep(3);
      
      // Call parent callback
      if (onConfirm) {
        onConfirm(rentalDetails);
      }
    }, 2000);
  };

  const handleClose = () => {
    setStep(1);
    setRentalData({
      startDate: '',
      endDate: '',
      pickupLocation: car?.location || '',
      dropoffLocation: car?.location || '',
      driverRequired: false,
      insurance: true
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">
            {step === 1 && 'Rental Details'}
            {step === 2 && 'Confirm Booking'}
            {step === 3 && 'Booking Confirmed!'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Car Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
              <Car className="h-10 w-10 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{car.make}</h3>
              <p className="text-gray-600">📍 {car.location}</p>
              <p className="text-gray-600">👥 {car.Seats} seats</p>
            </div>
          </div>
        </div>

        {/* Step 1: Rental Details */}
        {step === 1 && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={rentalData.startDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline h-4 w-4 mr-1" />
                  End Date
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={rentalData.endDate}
                  onChange={handleInputChange}
                  min={rentalData.startDate || new Date().toISOString().split('T')[0]}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Pickup Location
                </label>
                <input
                  type="text"
                  name="pickupLocation"
                  value={rentalData.pickupLocation}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter pickup location"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Drop-off Location
                </label>
                <input
                  type="text"
                  name="dropoffLocation"
                  value={rentalData.dropoffLocation}
                  onChange={handleInputChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter drop-off location"
                  required
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="driverRequired"
                  checked={rentalData.driverRequired}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Include Driver (+₹500/day)
                </label>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="insurance"
                  checked={rentalData.insurance}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Full Insurance Coverage (Recommended)
                </label>
              </div>
            </div>

            {/* Cost Preview */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">Cost Estimate</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Daily Rate:</span>
                  <span>{costBreakdown.formatted.dailyPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span>{days} day{days > 1 ? 's' : ''}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>{costBreakdown.formatted.total}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Confirmation */}
        {step === 2 && (
          <div className="p-6 space-y-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <h4 className="font-semibold text-blue-800 mb-3">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Car:</span>
                  <span className="font-medium">{car.make}</span>
                </div>
                <div className="flex justify-between">
                  <span>Duration:</span>
                  <span>{rentalData.startDate} to {rentalData.endDate}</span>
                </div>
                <div className="flex justify-between">
                  <span>Pickup:</span>
                  <span>{rentalData.pickupLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span>Drop-off:</span>
                  <span>{rentalData.dropoffLocation}</span>
                </div>
                {rentalData.driverRequired && (
                  <div className="flex justify-between">
                    <span>Driver:</span>
                    <span>Included</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-3">Payment Breakdown</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({days} days):</span>
                  <span>{costBreakdown.formatted.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST (18%):</span>
                  <span>{costBreakdown.formatted.tax}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total Amount:</span>
                  <span>{costBreakdown.formatted.total}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <div className="p-6 text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-green-800 mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600">Your car rental has been successfully booked.</p>
              <p className="text-sm text-gray-500 mt-2">
                Booking ID: BK{Date.now()}
              </p>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-between">
          {step < 3 && (
            <>
              <button
                onClick={handleClose}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleNext}
                disabled={isLoading || (step === 1 && (!rentalData.startDate || !rentalData.endDate))}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </>
                ) : (
                  <>
                    <span>{step === 1 ? 'Continue' : 'Confirm Booking'}</span>
                    {step === 2 && <CreditCard className="h-4 w-4" />}
                  </>
                )}
              </button>
            </>
          )}
          {step === 3 && (
            <button
              onClick={handleClose}
              className="w-full px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default RentalModal;
