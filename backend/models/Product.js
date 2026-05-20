import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true
    },
    price: {
        type: Number,
        require: true,
        min: 0
    },
    description: String,
    viewsCount: {
        type: Number,
        default: 0
    },
    inStock: {
        type: Number,
        default: true
    }
}, { timestamps: true })

const Product = mongoose.model("Product", productSchema);

export default Product;