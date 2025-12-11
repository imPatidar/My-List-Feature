import mongoose, { Schema, Document } from 'mongoose';
import { TVShow, Episode } from '../types';

export interface TVShowDocument extends Omit<TVShow, 'id'>, Document { }

const episodeSchema = new Schema<Episode>({
    episodeNumber: { type: Number, required: true },
    seasonNumber: { type: Number, required: true },
    releaseDate: { type: Date, required: true },
    director: { type: String, required: true },
    actors: [{ type: String, required: true }],
}, { _id: false });

const tvShowSchema = new Schema<TVShowDocument>({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    genres: [{ type: String, enum: ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'SciFi'], required: true }],
    episodes: { type: [episodeSchema], default: [] },
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const { _id, __v, ...rest } = ret;
            return rest;
        }
    }
});

export const TVShowModel = mongoose.model<TVShowDocument>('TVShow', tvShowSchema);
