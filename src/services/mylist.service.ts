import { MyListModel, MovieModel, TVShowModel } from '../models';
import { cacheService } from './cache.service';
import { AddToListRequest, PaginatedResponse, ListItemWithContent, ContentType } from '../types';
import { config } from '../config';

export class MyListService {
    // Add item to list, throws if content not found or already exists
    async addToList(userId: string, request: AddToListRequest): Promise<ListItemWithContent> {
        const { contentId, contentType } = request;

        const content = await this.getContentById(contentId, contentType);
        if (!content) {
            const error = new Error('Content not found');
            (error as any).statusCode = 404;
            throw error;
        }

        try {
            const listItem = await MyListModel.create({
                userId,
                contentId,
                contentType,
                addedAt: new Date(),
            });

            cacheService.invalidateUserList(userId);

            return {
                id: listItem._id.toString(),
                contentId: listItem.contentId,
                contentType: listItem.contentType,
                addedAt: listItem.addedAt,
                content,
            };
        } catch (error: any) {
            if (error.code === 11000) {
                const err = new Error('Item already in list');
                (err as any).statusCode = 409;
                throw err;
            }
            throw error;
        }
    }

    // Remove item, throws 404 if not found
    async removeFromList(userId: string, contentId: string): Promise<void> {
        const result = await MyListModel.findOneAndDelete({ userId, contentId });
        if (!result) {
            const error = new Error('Item not found in list');
            (error as any).statusCode = 404;
            throw error;
        }
        cacheService.invalidateUserList(userId);
    }

    // Get paginated list with caching for fast reads
    async getList(
        userId: string,
        page: number = 1,
        limit: number = config.pagination.defaultLimit
    ): Promise<PaginatedResponse<ListItemWithContent>> {
        limit = Math.min(limit, config.pagination.maxLimit);
        page = Math.max(1, page);

        const cacheKey = `mylist:${userId}:${page}:${limit}`;
        const cached = cacheService.get<PaginatedResponse<ListItemWithContent>>(cacheKey);
        if (cached) return cached;

        const skip = (page - 1) * limit;

        // Fetch items and count in parallel
        const [items, total] = await Promise.all([
            MyListModel.find({ userId }).sort({ addedAt: -1 }).skip(skip).limit(limit).lean(),
            MyListModel.countDocuments({ userId }),
        ]);

        // Resolve content details in parallel
        const itemsWithContent = await Promise.all(
            items.map(async (item) => ({
                id: item._id.toString(),
                contentId: item.contentId,
                contentType: item.contentType,
                addedAt: item.addedAt,
                content: await this.getContentById(item.contentId, item.contentType),
            }))
        );

        const totalPages = Math.ceil(total / limit);
        const response: PaginatedResponse<ListItemWithContent> = {
            items: itemsWithContent,
            pagination: {
                page,
                limit,
                total,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1,
            },
        };

        cacheService.set(cacheKey, response);
        return response;
    }

    private async getContentById(contentId: string, contentType: ContentType): Promise<any | null> {
        return contentType === 'movie'
            ? MovieModel.findOne({ id: contentId }).lean()
            : TVShowModel.findOne({ id: contentId }).lean();
    }
}

export const myListService = new MyListService();
