/**
 * mongodb.ts
 *
 *      Ash - MongoDB Setup:
 *          Library wrapper for mongodb functionality
 *          Not testing for production right now
 *
 */

import { MongoClient } from 'mongodb';

if (!process.env.MONGODB_URI) {
    throw new Error('Mongo URI missing from .env.local');
}

const URI: string = process.env.MONGODB_URI;
const OPTIONS = {};

let client, clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
    if (!global._mongoClientPromise) {
        client = new MongoClient(URI, OPTIONS);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
} else {
    client = new MongoClient(URI, OPTIONS);
    clientPromise = client.connect();
}

export default clientPromise;
