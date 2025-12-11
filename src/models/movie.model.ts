import mongoose, { Schema, Document } from 'mongoose';
import { Movie } from '../types';

export interface MovieDocument extends Omit<Movie, 'id'>, Document { }

const movieSchema = new Schema<MovieDocument>({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    genres: [{ type: String, enum: ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'SciFi'], required: true }],
    releaseDate: { type: Date, required: true },
    director: { type: String, required: true },
    actors: [{ type: String, required: true }],
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const { _id, __v, ...rest } = ret;
            return rest;
        }
    }
});

export const MovieModel = mongoose.model<MovieDocument>('Movie', movieSchema);
