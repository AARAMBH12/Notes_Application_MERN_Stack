const { MongoClient } = require('mongodb');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

async function run() {
    try {
        await client.connect();
        const res = await client.db('admin').command({ ping: 1 });
        console.log('MongoDB ping response:', res);
        await client.close();
        process.exit(0);
    } catch (err) {
        console.error('MongoDB ping failed:', err);
        process.exit(1);
    }
}

run();
