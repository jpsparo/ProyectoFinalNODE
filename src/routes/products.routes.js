import { Router } from 'express';
import * as productsController from '../controllers/products.controller.js';
import { authenticateJWT } from '../middlewares/auth.middleware.js';


const router = Router();


// GET /api/products -> get all products (protected)
router.get('/', authenticateJWT, productsController.getAllProducts);


// GET /api/products/:id -> get product by id (protected)
router.get('/:id', authenticateJWT, productsController.getProductById);


// POST /api/products/create -> create a product (protected)
router.post('/create', authenticateJWT, productsController.createProduct);


// DELETE /api/products/:id -> delete product (protected)
router.delete('/:id', authenticateJWT, productsController.deleteProduct);


export default router;