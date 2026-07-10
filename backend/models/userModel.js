const mongoose = require('mongoose');

const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/noteApp';

const mongooseOptions = {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    retryWrites: true,
    w: 'majority'
};

console.log('Attempting MongoDB connection to', mongoUri.startsWith('mongodb://127.0.0.1') ? mongoUri : 'MONGODB_URI');

mongoose.connect(mongoUri, mongooseOptions).catch(err => console.log('MongoDB connection error:', err));

mongoose.connection.on('connected', () => {
    console.log('MongoDB connected successfully');
});

mongoose.connection.on('error', (err) => {
    console.log('MongoDB connection error:', err);
});

const userSchema = new mongoose.Schema({
    username: String,
    name: String,
    email: String,
    password: String,
    profilePic: String,
    date: {
        type: Date,
        default: Date.now
    }
});

mongoose.model('User', userSchema);

module.exports = mongoose.model('User');