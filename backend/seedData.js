import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// MongoDB connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/CarRental_new';
mongoose.connect(mongoURI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Car Schema
const carSchema = new mongoose.Schema({
    make: String,
    rating: String,
    year: Number,
    price: Number,
    location: String,
    Seats: Number,
    mileage: Number,
    image: String
});

// User Schema
const userSchema = new mongoose.Schema({
    email: String,
    username: String,
    password: String,
    phoneNumber: String,
    useraddrees: String
});

// Booking Schema
const bookingSchema = new mongoose.Schema({
    name: String,
    phoneNumber: String,
    email: String,
    licenseNumber: String,
    aadharNumber: String,
    amount: Number,
    carname: String,
    createdAt: { type: Date, default: Date.now }
});

const Car = mongoose.model('Car', carSchema);
const User = mongoose.model('User', userSchema);
const Booking = mongoose.model('Booking', bookingSchema);

// Sample Data
const sampleCars = [
    {
        make: "BMW 5 Series",
        rating: "4.8",
        year: 2023,
        price: 120,
        location: "Mumbai",
        Seats: 5,
        mileage: 15,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e"
    },
    {
        make: "Mercedes-Benz AMG GT",
        rating: "4.9",
        year: 2024,
        price: 200,
        location: "Delhi",
        Seats: 4,
        mileage: 12,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8"
    },
    {
        make: "Audi A6",
        rating: "4.7",
        year: 2023,
        price: 110,
        location: "Bangalore",
        Seats: 5,
        mileage: 16,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6"
    },
    {
        make: "Toyota Fortuner",
        rating: "4.6",
        year: 2023,
        price: 80,
        location: "Chennai",
        Seats: 7,
        mileage: 14,
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb"
    },
    {
        make: "Honda City",
        rating: "4.5",
        year: 2022,
        price: 50,
        location: "Pune",
        Seats: 5,
        mileage: 18,
        image: "https://images.unsplash.com/photo-1606611013875-7afd2c2e6b8e"
    },
    {
        make: "Hyundai Creta",
        rating: "4.4",
        year: 2023,
        price: 60,
        location: "Hyderabad",
        Seats: 5,
        mileage: 17,
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2"
    },
    {
        make: "Maruti Suzuki Swift",
        rating: "4.3",
        year: 2022,
        price: 35,
        location: "Kolkata",
        Seats: 5,
        mileage: 22,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2"
    },
    {
        make: "Skoda Slavia",
        rating: "4.6",
        year: 2023,
        price: 70,
        location: "Ahmedabad",
        Seats: 5,
        mileage: 16,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf"
    },
    {
        make: "Chevrolet Camaro",
        rating: "4.9",
        year: 2024,
        price: 180,
        location: "Mumbai",
        Seats: 4,
        mileage: 13,
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24"
    },
    {
        make: "Tesla Model 3",
        rating: "4.8",
        year: 2024,
        price: 150,
        location: "Bangalore",
        Seats: 5,
        mileage: 0,
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89"
    },
    {
        make: "Porsche 911",
        rating: "5.0",
        year: 2024,
        price: 250,
        location: "Delhi",
        Seats: 4,
        mileage: 11,
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70"
    },
    {
        make: "Ford Mustang",
        rating: "4.7",
        year: 2023,
        price: 140,
        location: "Mumbai",
        Seats: 4,
        mileage: 14,
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
    },
    {
        make: "Kia Seltos",
        rating: "4.5",
        year: 2023,
        price: 65,
        location: "Jaipur",
        Seats: 5,
        mileage: 16,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b"
    },
    {
        make: "Nissan Magnite",
        rating: "4.3",
        year: 2022,
        price: 45,
        location: "Lucknow",
        Seats: 5,
        mileage: 19,
        image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2"
    },
    {
        make: "Volkswagen Virtus",
        rating: "4.6",
        year: 2023,
        price: 75,
        location: "Chandigarh",
        Seats: 5,
        mileage: 17,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf"
    }
];

const sampleUsers = [
    {
        email: "john.doe@example.com",
        username: "John Doe",
        password: "password123",
        phoneNumber: "+91-9876543210",
        useraddrees: "123 MG Road, Mumbai, Maharashtra"
    },
    {
        email: "jane.smith@example.com",
        username: "Jane Smith",
        password: "password123",
        phoneNumber: "+91-9876543211",
        useraddrees: "456 Connaught Place, Delhi"
    },
    {
        email: "raj.kumar@example.com",
        username: "Raj Kumar",
        password: "password123",
        phoneNumber: "+91-9876543212",
        useraddrees: "789 Brigade Road, Bangalore, Karnataka"
    },
    {
        email: "priya.sharma@example.com",
        username: "Priya Sharma",
        password: "password123",
        phoneNumber: "+91-9876543213",
        useraddrees: "321 Anna Salai, Chennai, Tamil Nadu"
    },
    {
        email: "demo@test.com",
        username: "Demo User",
        password: "demo123",
        phoneNumber: "+91-9999999999",
        useraddrees: "Demo Address, Test City"
    }
];

const sampleBookings = [
    {
        name: "John Doe",
        phoneNumber: "+91-9876543210",
        email: "john.doe@example.com",
        licenseNumber: "MH01-20230001234",
        aadharNumber: "1234-5678-9012",
        amount: 10020,
        carname: "BMW 5 Series"
    },
    {
        name: "Jane Smith",
        phoneNumber: "+91-9876543211",
        email: "jane.smith@example.com",
        licenseNumber: "DL02-20230005678",
        aadharNumber: "2345-6789-0123",
        amount: 16700,
        carname: "Mercedes-Benz AMG GT"
    },
    {
        name: "Raj Kumar",
        phoneNumber: "+91-9876543212",
        email: "raj.kumar@example.com",
        licenseNumber: "KA03-20230009012",
        aadharNumber: "3456-7890-1234",
        amount: 4175,
        carname: "Honda City"
    }
];

// Seed function
async function seedDatabase() {
    try {
        console.log('🗑️  Clearing existing data...');
        await Car.deleteMany({});
        await User.deleteMany({});
        await Booking.deleteMany({});

        console.log('🚗 Adding sample cars...');
        await Car.insertMany(sampleCars);
        console.log(`✅ Added ${sampleCars.length} cars`);

        console.log('👥 Adding sample users...');
        // Hash passwords before inserting
        const usersWithHashedPasswords = await Promise.all(
            sampleUsers.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, 10)
            }))
        );
        await User.insertMany(usersWithHashedPasswords);
        console.log(`✅ Added ${sampleUsers.length} users`);

        console.log('📋 Adding sample bookings...');
        await Booking.insertMany(sampleBookings);
        console.log(`✅ Added ${sampleBookings.length} bookings`);

        console.log('\n🎉 Database seeded successfully!');
        console.log('\n📊 Summary:');
        console.log(`   Cars: ${sampleCars.length}`);
        console.log(`   Users: ${sampleUsers.length}`);
        console.log(`   Bookings: ${sampleBookings.length}`);
        
        console.log('\n🔐 Sample Login Credentials:');
        console.log('   Email: demo@test.com');
        console.log('   Password: demo123');
        console.log('\n   OR');
        console.log('   Email: john.doe@example.com');
        console.log('   Password: password123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

// Run seeding
seedDatabase();
