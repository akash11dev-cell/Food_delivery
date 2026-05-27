import Redis from "ioredis";

export const redis = new Redis({
    host: 'localhost',
    port: 6379,
})

redis.on('connect', () => console.log('redis is connected'))
redis.on('error', (err) => console.error('redis connection error:', err))