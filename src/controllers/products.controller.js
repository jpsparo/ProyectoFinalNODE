import * as productsService from '../services/products.service.js';


export const getAllProducts = async (req, res, next) => {
try {
const products = await productsService.findAll();
res.json(products);
} catch (error) {
next(error);
}
};


export const getProductById = async (req, res, next) => {
try {
const { id } = req.params;
const product = await productsService.findById(id);
if (!product) return res.status(404).json({ message: 'Product not found' });
res.json(product);
} catch (error) {
next(error);
}
};


export const createProduct = async (req, res, next) => {
try {
const data = req.body;
// basic validation
if (!data.name || !data.price) return res.status(400).json({ message: 'name and price are required' });


const created = await productsService.create(data);
res.status(201).json(created);
} catch (error) {
next(error);
}
};


export const deleteProduct = async (req, res, next) => {
try {
const { id } = req.params;
const deleted = await productsService.remove(id);
if (!deleted) return res.status(404).json({ message: 'Product not found or already deleted' });
res.json({ message: 'Product deleted' });
} catch (error) {
next(error);
}
};