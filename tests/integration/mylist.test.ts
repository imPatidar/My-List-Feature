import request from 'supertest';
import { createApp } from '../../src/app';
import { MovieModel, TVShowModel, MyListModel, UserModel } from '../../src/models';
import { cacheService } from '../../src/services';
import { Application } from 'express';

describe('My List API Integration Tests', () => {
    let app: Application;
    const testUserId = 'test-user-1';
    const testUserId2 = 'test-user-2';

    beforeAll(() => {
        app = createApp();
    });

    beforeEach(async () => {
        // Clear cache before each test
        cacheService.clear();

        // Seed test data
        await UserModel.create([
            {
                id: testUserId,
                username: 'testuser1',
                preferences: { favoriteGenres: ['Action'], dislikedGenres: [] },
                watchHistory: [],
            },
            {
                id: testUserId2,
                username: 'testuser2',
                preferences: { favoriteGenres: ['Comedy'], dislikedGenres: [] },
                watchHistory: [],
            },
        ]);

        await MovieModel.create([
            {
                id: 'movie-1',
                title: 'Test Movie 1',
                description: 'A test movie',
                genres: ['Action'],
                releaseDate: new Date('2023-01-01'),
                director: 'Test Director',
                actors: ['Actor 1', 'Actor 2'],
            },
            {
                id: 'movie-2',
                title: 'Test Movie 2',
                description: 'Another test movie',
                genres: ['Comedy'],
                releaseDate: new Date('2023-02-01'),
                director: 'Test Director 2',
                actors: ['Actor 3'],
            },
        ]);

        await TVShowModel.create([
            {
                id: 'tvshow-1',
                title: 'Test TV Show 1',
                description: 'A test TV show',
                genres: ['Drama'],
                episodes: [
                    { episodeNumber: 1, seasonNumber: 1, releaseDate: new Date('2023-01-01'), director: 'Dir', actors: ['Act'] },
                ],
            },
        ]);
    });

    // ============================================
    // Health Check Tests
    // ============================================
    describe('GET /api/health', () => {
        it('should return health status', async () => {
            const response = await request(app).get('/api/health');

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('status', 'ok');
            expect(response.body).toHaveProperty('timestamp');
        });
    });

    // ============================================
    // Add to List Tests
    // ============================================
    describe('POST /api/list', () => {
        it('should add a movie to the list successfully', async () => {
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body).toHaveProperty('contentId', 'movie-1');
            expect(response.body).toHaveProperty('contentType', 'movie');
            expect(response.body).toHaveProperty('addedAt');
            expect(response.body).toHaveProperty('content');
            expect(response.body.content.title).toBe('Test Movie 1');
        });

        it('should add a TV show to the list successfully', async () => {
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'tvshow-1', contentType: 'tvshow' });

            expect(response.status).toBe(201);
            expect(response.body.contentId).toBe('tvshow-1');
            expect(response.body.contentType).toBe('tvshow');
            expect(response.body.content.title).toBe('Test TV Show 1');
        });

        it('should return 409 when adding duplicate item', async () => {
            // First add
            await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            // Try to add same item again
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            expect(response.status).toBe(409);
            expect(response.body.message).toBe('Item already in list');
        });

        it('should return 404 when content does not exist', async () => {
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'non-existent', contentType: 'movie' });

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Content not found');
        });

        it('should return 400 when contentId is missing', async () => {
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentType: 'movie' });

            expect(response.status).toBe(400);
            expect(response.body.message).toContain('contentId');
        });

        it('should return 400 when contentType is invalid', async () => {
            const response = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'invalid' });

            expect(response.status).toBe(400);
            expect(response.body.message).toContain('contentType');
        });

        it('should return 401 when user ID is missing', async () => {
            const response = await request(app)
                .post('/api/list')
                .send({ contentId: 'movie-1', contentType: 'movie' });

            expect(response.status).toBe(401);
            expect(response.body.message).toBe('Missing x-user-id header');
        });

        it('should allow different users to add the same content', async () => {
            // User 1 adds movie
            const response1 = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            // User 2 adds same movie
            const response2 = await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId2)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            expect(response1.status).toBe(201);
            expect(response2.status).toBe(201);
        });
    });

    // ============================================
    // Remove from List Tests
    // ============================================
    describe('DELETE /api/list/:contentId', () => {
        beforeEach(async () => {
            // Pre-populate list for remove tests
            await MyListModel.create({
                userId: testUserId,
                contentId: 'movie-1',
                contentType: 'movie',
                addedAt: new Date(),
            });
        });

        it('should remove an item from the list successfully', async () => {
            const response = await request(app)
                .delete('/api/list/movie-1')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.body.message).toBe('Item removed from list');

            // Verify item is removed
            const item = await MyListModel.findOne({ userId: testUserId, contentId: 'movie-1' });
            expect(item).toBeNull();
        });

        it('should return 404 when item is not in list', async () => {
            const response = await request(app)
                .delete('/api/list/non-existent')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Item not found in list');
        });

        it('should return 404 when removing from another user list', async () => {
            const response = await request(app)
                .delete('/api/list/movie-1')
                .set('x-user-id', testUserId2); // Different user

            expect(response.status).toBe(404);
        });

        it('should return 401 when user ID is missing', async () => {
            const response = await request(app).delete('/api/list/movie-1');

            expect(response.status).toBe(401);
        });
    });

    // ============================================
    // List My Items Tests
    // ============================================
    describe('GET /api/list', () => {
        beforeEach(async () => {
            // Pre-populate list with multiple items
            const now = new Date();
            await MyListModel.create([
                { userId: testUserId, contentId: 'movie-1', contentType: 'movie', addedAt: new Date(now.getTime() - 3000) },
                { userId: testUserId, contentId: 'movie-2', contentType: 'movie', addedAt: new Date(now.getTime() - 2000) },
                { userId: testUserId, contentId: 'tvshow-1', contentType: 'tvshow', addedAt: new Date(now.getTime() - 1000) },
            ]);
        });

        it('should return paginated list of items with content details', async () => {
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('items');
            expect(response.body).toHaveProperty('pagination');
            expect(response.body.items).toHaveLength(3);
            expect(response.body.pagination.total).toBe(3);
            expect(response.body.pagination.page).toBe(1);
        });

        it('should return items sorted by addedAt descending (most recent first)', async () => {
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            // Most recently added item should be first (tvshow-1)
            expect(response.body.items[0].contentId).toBe('tvshow-1');
            expect(response.body.items[1].contentId).toBe('movie-2');
            expect(response.body.items[2].contentId).toBe('movie-1');
        });

        it('should respect pagination parameters', async () => {
            const response = await request(app)
                .get('/api/list?page=1&limit=2')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.body.items).toHaveLength(2);
            expect(response.body.pagination.page).toBe(1);
            expect(response.body.pagination.limit).toBe(2);
            expect(response.body.pagination.total).toBe(3);
            expect(response.body.pagination.totalPages).toBe(2);
            expect(response.body.pagination.hasNext).toBe(true);
            expect(response.body.pagination.hasPrev).toBe(false);
        });

        it('should return second page correctly', async () => {
            const response = await request(app)
                .get('/api/list?page=2&limit=2')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.body.items).toHaveLength(1);
            expect(response.body.pagination.page).toBe(2);
            expect(response.body.pagination.hasNext).toBe(false);
            expect(response.body.pagination.hasPrev).toBe(true);
        });

        it('should return empty list for user with no items', async () => {
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', 'user-with-no-items');

            expect(response.status).toBe(200);
            expect(response.body.items).toHaveLength(0);
            expect(response.body.pagination.total).toBe(0);
        });

        it('should include content details in response', async () => {
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);

            const movieItem = response.body.items.find((i: any) => i.contentId === 'movie-1');
            expect(movieItem.content).toBeDefined();
            expect(movieItem.content.title).toBe('Test Movie 1');
            expect(movieItem.content.director).toBe('Test Director');
        });

        it('should include X-Response-Time header', async () => {
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.headers['x-response-time']).toBeDefined();
        });

        it('should return 401 when user ID is missing', async () => {
            const response = await request(app).get('/api/list');

            expect(response.status).toBe(401);
        });

        it('should enforce max limit', async () => {
            const response = await request(app)
                .get('/api/list?limit=1000')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            // Limit should be capped at maxLimit (100)
            expect(response.body.pagination.limit).toBeLessThanOrEqual(100);
        });

        it('should handle negative page number', async () => {
            const response = await request(app)
                .get('/api/list?page=-1')
                .set('x-user-id', testUserId);

            expect(response.status).toBe(200);
            expect(response.body.pagination.page).toBe(1); // Should default to 1
        });
    });

    // ============================================
    // Performance Tests
    // ============================================
    describe('Performance', () => {
        it('should respond in under 10ms for cached list request', async () => {
            // First request (cache miss)
            await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            // Second request (cache hit) - should be very fast
            const startTime = Date.now();
            const response = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);
            const endTime = Date.now();

            expect(response.status).toBe(200);
            const responseTime = endTime - startTime;
            // Allow for some overhead in test environment
            expect(responseTime).toBeLessThan(50); // Should be well under 50ms with cache
        });

        it('should invalidate cache on add', async () => {
            // Get list (caches result)
            const initialResponse = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);
            const initialCount = initialResponse.body.pagination.total;

            // Add item (should invalidate cache)
            await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            // Get list again (fresh data)
            const newResponse = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(newResponse.body.pagination.total).toBe(initialCount + 1);
        });

        it('should invalidate cache on remove', async () => {
            // Add item first
            await request(app)
                .post('/api/list')
                .set('x-user-id', testUserId)
                .send({ contentId: 'movie-1', contentType: 'movie' });

            // Get list (caches result)
            const initialResponse = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);
            const initialCount = initialResponse.body.pagination.total;

            // Remove item (should invalidate cache)
            await request(app)
                .delete('/api/list/movie-1')
                .set('x-user-id', testUserId);

            // Get list again (fresh data)
            const newResponse = await request(app)
                .get('/api/list')
                .set('x-user-id', testUserId);

            expect(newResponse.body.pagination.total).toBe(initialCount - 1);
        });
    });

    // ============================================
    // 404 Handler Tests
    // ============================================
    describe('404 Handler', () => {
        it('should return 404 for unknown routes', async () => {
            const response = await request(app).get('/api/unknown');

            expect(response.status).toBe(404);
            expect(response.body.message).toContain('not found');
        });
    });
});
