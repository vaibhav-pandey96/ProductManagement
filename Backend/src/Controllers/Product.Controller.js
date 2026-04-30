import Product from "../models/Product.model.js";
import mongoose from "mongoose";

//AddProduct Function

export const addProduct = async(req, res) => {
    try {
        const product = new Product(req.body); // get the product from the client
        await product.save() // wait and save the product to mongoDB and when its doen then - 
        res.status(201).json({message: "Product Added Successfully!!"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};


// getProduct Function to see the Products
export const getProduct = async(req, res) =>{
    try {
        const products = await Product.find().sort({expiryDate: 1}) // Find the Products from the database and then sort in according to expire date and then store it in products variable
        res.json(products); // send the obtained Products to the client in json format
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};


// updateProduct Function
export const updateProduct = async(req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(  // From the Product , find the product with id and update it using (logic) and store it in updatedProduct
            req.params.id,  // get the id from params object from route
            req.body, // Get the changes from the Client side
            {returnDocument: 'after'}// Show The Changes one only
        )
        res.json(updatedProduct);  // send the updatedProduct in json format at a res to the client 
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};

// Function to delete the Product

export const deleteProduct = async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id)
        res.json({message: "Deleted Successfully"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
};