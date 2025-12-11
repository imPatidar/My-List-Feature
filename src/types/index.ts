export type Genre = 'Action' | 'Comedy' | 'Drama' | 'Fantasy' | 'Horror' | 'Romance' | 'SciFi';

export interface User {
    id: string;
    username: string;
    preferences: {
        favoriteGenres: Genre[];
        dislikedGenres: Genre[];
    };
    watchHistory: Array<{
        contentId: string;
        watchedOn: Date;
        rating?: number;
    }>;
}

export interface Movie {
    id: string;
    title: string;
    description: string;
    genres: Genre[];
    releaseDate: Date;
    director: string;
    actors: string[];
}

export interface Episode {
    episodeNumber: number;
    seasonNumber: number;
    releaseDate: Date;
    director: string;
    actors: string[];
}

export interface TVShow {
    id: string;
    title: string;
    description: string;
    genres: Genre[];
    episodes: Episode[];
}

export type ContentType = 'movie' | 'tvshow';

export interface MyListItem {
    id: string;
    userId: string;
    contentId: string;
    contentType: ContentType;
    addedAt: Date;
}

export interface AddToListRequest {
    contentId: string;
    contentType: ContentType;
}

export interface PaginatedResponse<T> {
    items: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}

export interface ApiError {
    error: string;
    message: string;
    statusCode: number;
}

export interface ListItemWithContent {
    id: string;
    contentId: string;
    contentType: ContentType;
    addedAt: Date;
    content: Movie | TVShow | null;
}
