import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName: String,
    cost: Number,
    expiryDate: Date,
    stockCount: Number,
    image: String
});

const Product = mongoose.model("Product", productSchema);

export default Product;