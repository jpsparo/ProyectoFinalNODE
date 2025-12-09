import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import productsRoutes from './src/routes/products.routes.js';
import authRoutes from './src/routes/auth.routes.js';
import { notFoundHandler, generalErrorHandler } from './src/middlewares/error.middleware.js';


dotenv.config();


const app = express();
const PORT = process.env.PORT || 3000;


// Middlewares
app.use(cors());
app.use(bodyParser.json());


// Routes
app.use('/api/products', productsRoutes);
app.use('/auth', authRoutes);


// 404 for unknown routes
app.use(notFoundHandler);


// Error handler
app.use(generalErrorHandler);


app.listen(PORT, () => console.log(`Server running on port ${PORT}`));