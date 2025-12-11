import { Request, Response, NextFunction } from 'express';

// Mock auth - extracts user ID from header, replace with JWT in production
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const userId = req.headers['x-user-id'] as string;

    if (!userId) {
        res.status(401).json({
            error: 'Unauthorized',
            message: 'Missing x-user-id header',
            statusCode: 401,
        });
        return;
    }

    (req as any).userId = userId;
    next();
};
