import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoServer: MongoMemoryServer;

/**
 * Test setup - runs before all tests
 * Uses in-memory MongoDB for isolation and speed
 */
beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
});

/**
 * Clean up after each test
 */
afterEach(async () => {
    const collections = mongoose.connection.collections;
    for (const key in collections) {
        await collections[key].deleteMany({});
    }
});

/**
 * Teardown - runs after all tests
 */
afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
});

// Increase test timeout for CI environments
jest.setTimeout(30000);
