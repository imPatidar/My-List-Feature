import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../types';

// Global error handler
export const errorHandler = (
    err: Error & { statusCode?: number },
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    const statusCode = err.statusCode || 500;
    const response: ApiError = {
        error: statusCode >= 500 ? 'Internal Server Error' : 'Error',
        message: err.message || 'Something went wrong',
        statusCode,
    };
    res.status(statusCode).json(response);
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response): void => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.method} ${req.path} not found`,
        statusCode: 404,
    });
};
