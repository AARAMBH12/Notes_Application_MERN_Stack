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
const notesSchema = new mongoose.Schema({
  title: String,
  description: String,
  content: String,
  isImportant: Boolean,
  uploadedBy: String,
  date:{
    type: Date,
    default: Date.now
  }
});

mongoose.model("Notes", notesSchema);

module.exports = mongoose.model("Notes");