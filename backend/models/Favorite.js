import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  carId: {
    type: String,
    required: true
  },
  addedAt: {
    type: Date,
    default: Date.now
  }
});

favoriteSchema.index({ userId: 1, carId: 1 }, { unique: true });

export default mongoose.model('Favorite', favoriteSchema);
