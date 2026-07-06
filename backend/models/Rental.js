// Rental Model for CarRental_new Database
import mongoose from 'mongoose';

const rentalSchema = new mongoose.Schema({
    // Booking Information
    bookingId: {
        type: String,
        required: [true, 'Booking ID is required'],
        unique: true,
        trim: true
    },
    
    // User and Car References
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    carId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: [true, 'Car ID is required']
    },
    
    // Rental Period
    startDate: {
        type: Date,
        required: [true, 'Start date is required']
    },
    endDate: {
        type: Date,
        required: [true, 'End date is required']
    },
    days: {
        type: Number,
        required: [true, 'Number of days is required'],
        min: [1, 'Rental must be at least 1 day']
    },
    
    // Location Information
    pickupLocation: {
        type: String,
        required: [true, 'Pickup location is required'],
        trim: true
    },
    dropoffLocation: {
        type: String,
        required: [true, 'Drop-off location is required'],
        trim: true
    },
    
    // Pricing Information
    dailyRate: {
        type: Number,
        required: [true, 'Daily rate is required'],
        min: [0, 'Daily rate cannot be negative']
    },
    subtotal: {
        type: Number,
        required: [true, 'Subtotal is required'],
        min: [0, 'Subtotal cannot be negative']
    },
    tax: {
        type: Number,
        required: [true, 'Tax amount is required'],
        min: [0, 'Tax cannot be negative']
    },
    totalCost: {
        type: Number,
        required: [true, 'Total cost is required'],
        min: [0, 'Total cost cannot be negative']
    },
    currency: {
        type: String,
        default: 'INR',
        enum: ['INR', 'USD', 'EUR']
    },
    
    // Additional Services
    driverRequired: {
        type: Boolean,
        default: false
    },
    driverCost: {
        type: Number,
        default: 0,
        min: [0, 'Driver cost cannot be negative']
    },
    insurance: {
        type: Boolean,
        default: true
    },
    insuranceCost: {
        type: Number,
        default: 0,
        min: [0, 'Insurance cost cannot be negative']
    },
    
    // Security and Deposits
    securityDeposit: {
        type: Number,
        default: 0,
        min: [0, 'Security deposit cannot be negative']
    },
    securityDepositStatus: {
        type: String,
        enum: ['pending', 'collected', 'refunded'],
        default: 'pending'
    },
    
    // Rental Status
    status: {
        type: String,
        enum: ['confirmed', 'active', 'completed', 'cancelled', 'no-show'],
        default: 'confirmed'
    },
    
    // Payment Information
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'partial', 'refunded', 'failed'],
        default: 'pending'
    },
    paymentMethod: {
        type: String,
        enum: ['cash', 'card', 'upi', 'bank_transfer', 'wallet'],
        default: 'cash'
    },
    paymentId: {
        type: String,
        trim: true
    },
    
    // Timestamps
    bookingDate: {
        type: Date,
        default: Date.now
    },
    confirmationDate: {
        type: Date
    },
    pickupDate: {
        type: Date
    },
    returnDate: {
        type: Date
    },
    
    // Additional Information
    specialRequests: {
        type: String,
        trim: true,
        maxlength: [500, 'Special requests cannot exceed 500 characters']
    },
    notes: {
        type: String,
        trim: true,
        maxlength: [1000, 'Notes cannot exceed 1000 characters']
    },
    
    // Contact Information
    contactNumber: {
        type: String,
        trim: true
    },
    emergencyContact: {
        name: String,
        phone: String,
        relation: String
    },
    
    // Vehicle Condition
    pickupCondition: {
        fuelLevel: {
            type: Number,
            min: [0, 'Fuel level cannot be negative'],
            max: [100, 'Fuel level cannot exceed 100%']
        },
        mileage: Number,
        damages: [String],
        photos: [String]
    },
    returnCondition: {
        fuelLevel: {
            type: Number,
            min: [0, 'Fuel level cannot be negative'],
            max: [100, 'Fuel level cannot exceed 100%']
        },
        mileage: Number,
        damages: [String],
        photos: [String]
    },
    
    // Rating and Review
    rating: {
        type: Number,
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot exceed 5']
    },
    review: {
        type: String,
        trim: true,
        maxlength: [1000, 'Review cannot exceed 1000 characters']
    },
    
    // Metadata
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
    collection: 'rentals' // Explicitly set collection name
});

// Indexes for better performance
rentalSchema.index({ bookingId: 1 }, { unique: true });
rentalSchema.index({ userId: 1 });
rentalSchema.index({ carId: 1 });
rentalSchema.index({ status: 1 });
rentalSchema.index({ startDate: 1, endDate: 1 });
rentalSchema.index({ bookingDate: -1 });

// Pre-save middleware to update updatedAt
rentalSchema.pre('save', function(next) {
    this.updatedAt = new Date();
    next();
});

// Pre-save validation
rentalSchema.pre('save', function(next) {
    // Ensure end date is after start date
    if (this.endDate <= this.startDate) {
        next(new Error('End date must be after start date'));
    }
    
    // Calculate days if not provided
    if (!this.days) {
        const timeDiff = this.endDate.getTime() - this.startDate.getTime();
        this.days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    }
    
    next();
});

// Static method to generate unique booking ID
rentalSchema.statics.generateBookingId = function() {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `BK${timestamp.slice(-6)}${random}`;
};

// Static method to find rentals by user
rentalSchema.statics.findByUser = function(userId) {
    return this.find({ userId }).populate('carId', 'make model location').sort({ bookingDate: -1 });
};

// Static method to find rentals by car
rentalSchema.statics.findByCar = function(carId) {
    return this.find({ carId }).populate('userId', 'username email').sort({ startDate: -1 });
};

// Static method to get rental statistics
rentalSchema.statics.getRentalStats = async function() {
    const totalRentals = await this.countDocuments();
    const activeRentals = await this.countDocuments({ status: 'active' });
    const completedRentals = await this.countDocuments({ status: 'completed' });
    const cancelledRentals = await this.countDocuments({ status: 'cancelled' });
    
    return {
        total: totalRentals,
        active: activeRentals,
        completed: completedRentals,
        cancelled: cancelledRentals,
        confirmed: await this.countDocuments({ status: 'confirmed' })
    };
};

// Instance method to update status
rentalSchema.methods.updateStatus = async function(newStatus) {
    this.status = newStatus;
    
    // Set appropriate timestamps based on status
    switch (newStatus) {
        case 'confirmed':
            this.confirmationDate = new Date();
            break;
        case 'active':
            this.pickupDate = new Date();
            break;
        case 'completed':
            this.returnDate = new Date();
            break;
    }
    
    this.updatedAt = new Date();
    return await this.save();
};

// Virtual for rental duration in a readable format
rentalSchema.virtual('durationText').get(function() {
    if (this.days === 1) return '1 day';
    return `${this.days} days`;
});

// Ensure virtual fields are serialized
rentalSchema.set('toJSON', {
    virtuals: true
});

// Create and export the Rental model
const Rental = mongoose.model('Rental', rentalSchema);

export default Rental;
