import { config } from '../config';

interface CacheEntry<T> {
    data: T;
    expiresAt: number;
}

// Simple in-memory cache with TTL, swap for Redis in production
class CacheService {
    private cache: Map<string, CacheEntry<any>> = new Map();
    private ttl: number;

    constructor(ttlSeconds: number = config.cache.ttl) {
        this.ttl = ttlSeconds * 1000;
    }

    get<T>(key: string): T | null {
        const entry = this.cache.get(key);
        if (!entry) return null;
        if (Date.now() > entry.expiresAt) {
            this.cache.delete(key);
            return null;
        }
        return entry.data as T;
    }

    set<T>(key: string, data: T, ttlSeconds?: number): void {
        const ttl = ttlSeconds ? ttlSeconds * 1000 : this.ttl;
        this.cache.set(key, { data, expiresAt: Date.now() + ttl });
    }

    delete(key: string): void {
        this.cache.delete(key);
    }

    deleteByPrefix(prefix: string): void {
        for (const key of this.cache.keys()) {
            if (key.startsWith(prefix)) this.cache.delete(key);
        }
    }

    invalidateUserList(userId: string): void {
        this.deleteByPrefix(`mylist:${userId}`);
    }

    clear(): void {
        this.cache.clear();
    }

    getStats(): { size: number; keys: string[] } {
        return { size: this.cache.size, keys: Array.from(this.cache.keys()) };
    }
}

export const cacheService = new CacheService();
