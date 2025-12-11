import express, { Application } from 'express';
import cors from 'cors';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware';

export const createApp = (): Application => {
    const app = express();

    app.use(cors());
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));

    // Request logging in dev
    if (process.env.NODE_ENV !== 'test') {
        app.use((req, res, next) => {
            console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
            next();
        });
    }

    app.use('/api', routes);
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
};
