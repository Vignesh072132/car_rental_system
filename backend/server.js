import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'
import carRoutes from './carRoutes.js';
import User from './SigningModel.js';
import Favorite from './models/Favorite.js';
import Review from './models/Review.js';
import Activity from './models/Activity.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// CORS configuration
const corsOptions = {
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173', 'http://127.0.0.1:5174'],
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' })); // Increased payload size limit

// MongoDB connection using environment variables - Local MongoDB Compass
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/CarRental_new';
const dbName = process.env.DB_NAME || 'CarRental_new';

mongoose.connect(mongoURI)
    .then(() => {
        console.log('✅ MongoDB connected successfully');
        console.log('📊 New Database:', dbName);
        console.log('🔗 Connection URI:', mongoURI.replace(/\/\/.*@/, '//***:***@')); // Hide credentials
        console.log('🗂️ Collections: users, cars, rentals');
        console.log('🆕 Fresh start - no existing user data migrated');
    })
    .catch(err => console.error('❌ MongoDB connection error:', err));

app.use('/api', carRoutes);

// User Registration Route
app.post('/api/createuser', async (req, res) => {
    try {
        console.log('📝 Creating new user request received');
        console.log('📝 Request body:', req.body);
        console.log('📝 Request headers:', req.headers);

        const { email, username, password, phoneNumber, userAddress } = req.body;

        // Validation
        if (!email || !username || !password || !phoneNumber || !userAddress) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Hash password
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        const newUser = new User({
            email,
            username,
            password: hashedPassword,
            phoneNumber,
            useraddrees: userAddress // Note: using the field name from the original model
        });

        const savedUser = await newUser.save();
        console.log('✅ User saved to MongoDB:', savedUser._id);

        // Log activity
        try {
            await Activity.create({
                userId: savedUser._id,
                action: 'USER_SIGNUP',
                description: `User ${username} signed up`,
                metadata: { email, username }
            });
        } catch (activityError) {
            console.error('Activity logging error:', activityError);
        }

        res.status(201).json({
            success: true,
            message: 'User created successfully in CarRental_new database',
            id: savedUser._id,
            user: {
                id: savedUser._id,
                email: savedUser.email,
                username: savedUser.username,
                phoneNumber: savedUser.phoneNumber,
                userAddress: savedUser.useraddrees
            }
        });

    } catch (error) {
        console.error('❌ Error creating user:', error);

        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Email already exists'
            });
        }

        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// User Login Route
app.post('/api/login', async (req, res) => {
    try {
        console.log('🔐 Login attempt for:', req.body.email);

        const { email, password } = req.body;

        // Validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Find user in MongoDB
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found. Please sign up first.'
            });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid password'
            });
        }

        console.log('✅ Login successful for user:', user._id);

        // Log activity
        try {
            await Activity.create({
                userId: user._id,
                action: 'USER_LOGIN',
                description: `User ${user.username} logged in`,
                metadata: { email }
            });
        } catch (activityError) {
            console.error('Activity logging error:', activityError);
        }

        res.status(200).json({
            success: true,
            message: 'Login successful',
            id: user._id,
            user: {
                id: user._id,
                email: user.email,
                username: user.username,
                phoneNumber: user.phoneNumber,
                userAddress: user.useraddrees
            }
        });

    } catch (error) {
        console.error('❌ Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error',
            error: error.message
        });
    }
});

// Get all users (for testing)
app.get('/api/users', async (req, res) => {
    try {
        const users = await global.User.find({}, '-password').sort({ createdAt: -1 });
        const userStats = await global.User.getUserStats();

        res.json({
            success: true,
            count: users.length,
            stats: userStats,
            users: users.map(user => user.profile)
        });
    } catch (error) {
        console.error('❌ Error fetching users:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: error.message
        });
    }
});

app.get('/', (req, res) => {
    res.json({
        message: '🚗 Car Rental System API',
        status: 'Running',
        database: 'MongoDB Connected',
        endpoints: {
            signup: 'POST /api/createuser',
            login: 'POST /api/login',
            users: 'GET /api/users',
            cars: 'GET /api/cars',
            favorites: 'POST /api/favorites',
            reviews: 'POST /api/reviews',
            activities: 'GET /api/activities/:userId'
        }
    });
});

// Favorites Routes
app.post('/api/favorites', async (req, res) => {
    try {
        const { userId, carId } = req.body;
        const favorite = new Favorite({ userId, carId });
        await favorite.save();
        
        // Log activity
        try {
            await Activity.create({
                userId,
                action: 'ADD_FAVORITE',
                description: 'Added car to favorites',
                metadata: { carId }
            });
        } catch (activityError) {
            console.error('Activity logging error:', activityError);
        }
        
        res.status(201).json({ success: true, message: 'Added to favorites' });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Already in favorites' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/api/favorites/:userId', async (req, res) => {
    try {
        const favorites = await Favorite.find({ userId: req.params.userId });
        res.json({ success: true, favorites });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.delete('/api/favorites/:userId/:carId', async (req, res) => {
    try {
        await Favorite.deleteOne({ userId: req.params.userId, carId: req.params.carId });
        res.json({ success: true, message: 'Removed from favorites' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Reviews Routes
app.post('/api/reviews', async (req, res) => {
    try {
        const { userId, carId, rating, comment, userName } = req.body;
        const review = new Review({ userId, carId, rating, comment, userName });
        await review.save();
        res.status(201).json({ success: true, message: 'Review added', review });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

app.get('/api/reviews/:carId', async (req, res) => {
    try {
        const reviews = await Review.find({ carId: req.params.carId }).sort({ createdAt: -1 });
        res.json({ success: true, reviews });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Activity Routes
app.get('/api/activities/:userId', async (req, res) => {
    try {
        const activities = await Activity.find({ userId: req.params.userId }).sort({ createdAt: -1 }).limit(50);
        res.json({ success: true, activities });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Server configuration using environment variables
const PORT = process.env.PORT || 4000;
const HOST = process.env.HOST || '127.0.0.1';

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://${HOST}:${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📱 API endpoints available:`);
    console.log(`   - POST /api/createuser (User Registration)`);
    console.log(`   - POST /api/login (User Login)`);
    console.log(`   - GET /api/users (Get All Users)`);
    console.log(`   - GET /api/cars (Get All Cars)`);
    console.log(`📄 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:5174'}`);
});
