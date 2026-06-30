import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.log('\n⚠️  No MONGODB_URI found in environment variables.');
    console.log('🔄 Fallback: Using local JSON files for persistent storage.\n');
    return false;
  }

  try {
    // Set connection timeout to 5 seconds so it doesn't hang forever if the URI is invalid
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('\n🟢 Connected to MongoDB successfully.\n');
    return true;
  } catch (error) {
    console.log('\n🔴 Failed to connect to MongoDB:', error.message);
    console.log('🔄 Fallback: Using local JSON files for persistent storage.\n');
    return false;
  }
};
