import express from 'express';
import { initDb } from './config/init-db.js';
import inventoryRoutes from './routes/inventory.routes.js';
import storeRoutes from './routes/store.routes.js';
import httpStatusText from './utils/http-status-text.js';

const app = express();

app.use(express.json());

app.use('/api/inventory', inventoryRoutes);
app.use('/api/store', storeRoutes);


// global error handling middleware
app.use((err, req, res, next) => {
    res.status(err.statusCode || 500).json({
        status: err.status || httpStatusText.ERROR,
        message: err.message || 'Internal Server Error',
        code: err.statusCode
    })
})

await initDb();

export default app;
