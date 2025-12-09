import * as productsModel from '../models/products.model.js';


export const findAll = async () => {
return productsModel.getAll();
};


export const findById = async (id) => {
return productsModel.getById(id);
};


export const create = async (data) => {
return productsModel.create(data);
};


export const remove = async (id) => {
return productsModel.deleteById(id);
};