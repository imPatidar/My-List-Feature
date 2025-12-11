import mongoose, { Schema, Document } from 'mongoose';
import { MyListItem } from '../types';

export interface MyListDocument extends Omit<MyListItem, 'id'>, Document { }

const myListSchema = new Schema<MyListDocument>({
    userId: { type: String, required: true, index: true },
    contentId: { type: String, required: true },
    contentType: { type: String, enum: ['movie', 'tvshow'], required: true },
    addedAt: { type: Date, default: Date.now, index: true },
}, {
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            const { _id, __v, ...rest } = ret;
            return { id: _id.toString(), ...rest };
        }
    }
});

// Unique per user, fast duplicate check
myListSchema.index({ userId: 1, contentId: 1 }, { unique: true });
// Fast sorted pagination
myListSchema.index({ userId: 1, addedAt: -1 });

export const MyListModel = mongoose.model<MyListDocument>('MyList', myListSchema);
