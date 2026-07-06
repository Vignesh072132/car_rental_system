// Car Model for CarRental_new Database
import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
    // Basic Car Information
    make: {
        type: String,
        required: [true, 'Car make is required'],
        trim: true,
        maxlength: [50, 'Make cannot exceed 50 characters']
    },
    model: {
        type: String,
        trim: true,
        maxlength: [50, 'Model cannot exceed 50 characters']
    },
    year: {
        type: Number,
        min: [1990, 'Year must be 1990 or later'],
        max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
    },
    
    // Rental Information
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price must be positive']
    },
    currency: {
        type: String,
        default: 'INR',
        enum: ['INR', 'USD', 'EUR']
    },
    
    // Location and Availability
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    
    // Car Specifications
    seats: {
        type: Number,
        required: [true, 'Number of seats is required'],
        min: [1, 'Must have at least 1 seat'],
        max: [50, 'Cannot exceed 50 seats']
    },
    transmission: {
        type: String,
        enum: ['Manual', 'Automatic', 'CVT'],
        default: 'Automatic'
    },
    fuelType: {
        type: String,
        enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
        default: 'Petrol'
    },
    
    // Features and Amenities
    features: [{
        type: String,
        trim: true
    }],
    
    // Media
    image: {
        type: String,
        default: ''
    },
    images: [{
        type: String
    }],
    
    // Car Condition and Details
    mileage: {
        type: Number,
        min: [0, 'Mileage cannot be negative']
    },
    condition: {
        type: String,
        enum: ['Excellent', 'Good', 'Fair', 'Poor'],
        default: 'Good'
    },
    
    // Rental Terms
    minimumRentalDays: {
        type: Number,
        default: 1,
        min: [1, 'Minimum rental must be at least 1 day']
    },
    maximumRentalDays: {
        type: Number,
        default: 30,
        min: [1, 'Maximum rental must be at least 1 day']
    },
    
    // Insurance and Security
    insuranceIncluded: {
        type: Boolean,
        default: true
    },
    securityDeposit: {
        type: Number,
        default: 0,
        min: [0, 'Security deposit cannot be negative']
    },
    
    // Owner/Agency Information
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    agency: {
        name: String,
        contact: String,
        email: String
    },
    
    // Rental History
    rentalHistory: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Rental'
    }],
    
    // Ratings and Reviews
    rating: {
        average: {
            type: Number,
            default: 0,
            min: [0, 'Rating cannot be negative'],
            max: [5, 'Rating cannot exceed 5']
        },
        count: {
            type: Number,
            default: 0,
            min: [0, 'Rating count cannot be negative']
        }
    },
    
    // Metadata
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true,
    collection: 'cars' // Explicitly set collection name
});

// Indexes for better performance
carSchema.index({ make: 1, model: 1 });
carSchema.index({ location: 1 });
carSchema.index({ price: 1 });
carSchema.index({ isAvailable: 1 });
carSchema.index({ 'rating.average': -1 });
carSchema.index({ createdAt: -1 });

// Pre-save middleware to update updatedAt
carSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Virtual for full car name
carSchema.virtual('fullName').get(function() {
    return this.model ? `${this.make} ${this.model}` : this.make;
});

// Virtual for price per day in INR
carSchema.virtual('priceINR').get(function() {
    if (this.currency === 'USD') {
        return Math.round(this.price * 83.50); // Convert USD to INR
    }
    return this.price;
});

// Static method to find available cars
carSchema.statics.findAvailable = function(location = null) {
    const query = { isAvailable: true, isActive: true };
    if (location) {
        query.location = new RegExp(location, 'i');
    }
    return this.find(query).sort({ 'rating.average': -1, price: 1 });
};

// Static method to get car statistics
carSchema.statics.getCarStats = async function() {
    const totalCars = await this.countDocuments();
    const availableCars = await this.countDocuments({ isAvailable: true, isActive: true });
    const rentedCars = await this.countDocuments({ isAvailable: false, isActive: true });
    
    return {
        total: totalCars,
        available: availableCars,
        rented: rentedCars,
        inactive: totalCars - availableCars - rentedCars
    };
};

// Instance method to update availability
carSchema.methods.updateAvailability = async function(isAvailable) {
    this.isAvailable = isAvailable;
    this.updatedAt = new Date();
    return await this.save();
};

// Ensure virtual fields are serialized
carSchema.set('toJSON', {
    virtuals: true
});

// Create and export the Car model
const Car = mongoose.model('Car', carSchema);

export default Car;
