import express, { Router } from "express";
import {
    addProduct,
    getProduct,
    updateProduct,
    deleteProduct
} from '../Controllers/Product.Controller.js'

const router = express.Router();

//Create Products
router.post('/add', addProduct);

//View Products
router.get('/', getProduct);

//Update Products
router.put('/:id', updateProduct);

//Delete Products
router.delete('/:id', deleteProduct);

export default router;

// '/add', '/', '/:id'