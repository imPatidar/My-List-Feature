import dotenv from 'dotenv';

dotenv.config();

export const config = {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    mongodb: {
        uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/mylist',
    },
    cache: {
        ttl: parseInt(process.env.CACHE_TTL || '300', 10), // 5 minutes default
    },
    pagination: {
        defaultLimit: 10,
        maxLimit: 100,
    },
};
