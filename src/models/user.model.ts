import mongoose, { Schema, Document } from 'mongoose';
import { User } from '../types';

export interface UserDocument extends Omit<User, 'id'>, Document { }

const watchHistorySchema = new Schema({
    contentId: { type: String, required: true },
    watchedOn: { type: Date, required: true },
    rating: { type: Number, min: 1, max: 5 },
}, { _id: false });

const preferencesSchema = new Schema({
    favoriteGenres: [{ type: String, enum: ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'SciFi'] }],
    dislikedGenres: [{ type: String, enum: ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'SciFi'] }],
}, { _id: false });

const userSchema = new Schema<UserDocument>({
    id: { type: String, required: true, unique: true },
    username: { type: String, required: true },
    preferences: { type: preferencesSchema, required: true },
    watchHistory: { type: [watchHistorySchema], default: [] },
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const { _id, __v, ...rest } = ret;
            return rest;
        }
    }
});

export const UserModel = mongoose.model<UserDocument>('User', userSchema);
