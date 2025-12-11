# My List API

A high-performance backend service for the "My List" feature in an OTT platform. This API allows users to save their favorite movies and TV shows to a personalized list.

## Features

- **Add to My List** - Add movies or TV shows to user's list with duplicate prevention
- **Remove from My List** - Remove items from user's list
- **List My Items** - Retrieve paginated list with content details (optimized for <10ms response)

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Testing**: Jest with Supertest (integration tests use in-memory MongoDB)
- **Caching**: In-memory cache with TTL (production-ready for Redis)

## Quick Start

### Prerequisites

- Node.js 18+ 
- Docker and Docker Compose (for MongoDB)
- npm or yarn

### 1. Clone and Install

```bash
cd My-List
npm install
```

### 2. Start MongoDB

```bash
docker-compose up -d mongodb
```

### 3. Seed Database

```bash
npm run seed
```

This creates:
- 5 sample users
- 20 movies across different genres
- 10 TV shows with episodes
- Sample list items for testing

### 4. Start Development Server

```bash
npm run dev
```

Server runs at `http://localhost:3000`

### 5. Run Tests

```bash
npm test
```

For coverage report:
```bash
npm run test:coverage
```

## API Endpoints

All endpoints require the `x-user-id` header for authentication (mock auth).

### Health Check

```
GET /api/health
```

### Add to List

```http
POST /api/list
Content-Type: application/json
x-user-id: user-1

{
  "contentId": "movie-1",
  "contentType": "movie"
}
```

**Responses:**
- `201` - Item added successfully
- `400` - Invalid request body
- `401` - Missing user ID
- `404` - Content not found
- `409` - Item already in list

### Remove from List

```http
DELETE /api/list/:contentId
x-user-id: user-1
```

**Responses:**
- `200` - Item removed
- `401` - Missing user ID
- `404` - Item not found in list

### List My Items

```http
GET /api/list?page=1&limit=10
x-user-id: user-1
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)

**Response:**
```json
{
  "items": [
    {
      "id": "...",
      "contentId": "movie-1",
      "contentType": "movie",
      "addedAt": "2024-01-20T00:00:00.000Z",
      "content": {
        "id": "movie-1",
        "title": "The Last Frontier",
        "description": "...",
        "genres": ["SciFi", "Action"],
        "releaseDate": "2023-05-15T00:00:00.000Z",
        "director": "Christopher Nolan",
        "actors": ["..."]
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 4,
    "totalPages": 1,
    "hasNext": false,
    "hasPrev": false
  }
}
```

## Design Decisions

### Database Schema

**MyList Collection Indexes:**

1. **Compound Unique Index** `(userId, contentId)`:
   - Prevents duplicate items in a user's list at the database level
   - Enables O(1) duplicate checking on add operations

2. **Compound Index** `(userId, addedAt DESC)`:
   - Optimizes paginated queries sorted by addition date
   - Essential for achieving <10ms response times

### Performance Optimizations

1. **In-Memory Caching**:
   - Caches list responses per user with page/limit combination
   - Cache key format: `mylist:{userId}:{page}:{limit}`
   - TTL-based expiration (default: 5 minutes)
   - Automatic invalidation on add/remove operations

2. **Query Optimization**:
   - Uses `.lean()` for read-only queries (skips Mongoose hydration)
   - Parallel execution of item fetch and count queries
   - Parallel content detail fetching for all list items

3. **Database Index Strategy**:
   - Index-only scans for list queries
   - Covered queries for count operations

### Scalability

**Horizontal Scaling Ready:**
- Stateless API design
- Cache layer abstracted (swap in-memory for Redis in production)
- Connection pooling via Mongoose

**For Production:**
- Replace in-memory cache with Redis cluster
- Add request rate limiting
- Implement database read replicas for list queries

### Error Handling

- Consistent error response format with status codes
- Centralized error handling middleware
- Proper HTTP status codes (400, 401, 404, 409, 500)

## Testing Strategy

Integration tests cover:

| Category | Test Cases |
|----------|------------|
| Add to List | Success, duplicate prevention, missing content, validation |
| Remove from List | Success, not found, cross-user isolation |
| List Items | Pagination, sorting, empty list, content details |
| Performance | Cache hit/miss, cache invalidation |
| Error Handling | 401, 404, validation errors |

## Assumptions

1. **Authentication**: Using a simple `x-user-id` header for mock authentication. In production, this would be replaced with JWT validation.

2. **Content Existence**: Movies and TV shows are pre-existing in the database. The API validates content existence before adding to list.

3. **List Ordering**: Items are sorted by `addedAt` descending (most recently added first).

4. **Caching Granularity**: Cache is invalidated at the user level (all pages) on any modification to ensure consistency over stale reads.

## Project Structure

```
My-List/
├── src/
│   ├── config/           # Configuration and database connection
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Auth and error middleware
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express routes
│   ├── services/         # Business logic and caching
│   ├── types/            # TypeScript interfaces
│   ├── app.ts            # Express app setup
│   └── server.ts         # Server entry point
├── tests/
│   ├── integration/      # API integration tests
│   └── setup.ts          # Jest test setup
├── scripts/
│   └── seed.ts           # Database seeding
├── docker-compose.yml    # MongoDB and Redis containers
└── README.md
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Run production server |
| `npm run seed` | Seed database with sample data |
| `npm test` | Run integration tests |
| `npm run test:coverage` | Run tests with coverage report |

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | development | Environment mode |
| `PORT` | 3000 | Server port |
| `MONGODB_URI` | mongodb://localhost:27017/mylist | MongoDB connection string |
| `CACHE_TTL` | 300 | Cache TTL in seconds |

## License

MIT
