import { Request, Response, NextFunction } from 'express';
import { myListService } from '../services';
import { AddToListRequest } from '../types';

class MyListController {
    // Add item to user's list
    async addToList(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = (req as any).userId;
            const { contentId, contentType } = req.body as AddToListRequest;

            if (!contentId || typeof contentId !== 'string') {
                res.status(400).json({
                    error: 'Bad Request',
                    message: 'contentId is required and must be a string',
                    statusCode: 400,
                });
                return;
            }

            if (!contentType || !['movie', 'tvshow'].includes(contentType)) {
                res.status(400).json({
                    error: 'Bad Request',
                    message: 'contentType is required and must be "movie" or "tvshow"',
                    statusCode: 400,
                });
                return;
            }

            const item = await myListService.addToList(userId, { contentId, contentType });
            res.status(201).json(item);
        } catch (error) {
            next(error);
        }
    }

    // Remove item from user's list
    async removeFromList(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const userId = (req as any).userId;
            const { contentId } = req.params;

            if (!contentId) {
                res.status(400).json({
                    error: 'Bad Request',
                    message: 'contentId is required',
                    statusCode: 400,
                });
                return;
            }

            await myListService.removeFromList(userId, contentId);
            res.status(200).json({ message: 'Item removed from list' });
        } catch (error) {
            next(error);
        }
    }

    // Get paginated list items
    async getList(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const startTime = Date.now();
            const userId = (req as any).userId;
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;

            const result = await myListService.getList(userId, page, limit);

            res.setHeader('X-Response-Time', `${Date.now() - startTime}ms`);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    }
}

export const myListController = new MyListController();
