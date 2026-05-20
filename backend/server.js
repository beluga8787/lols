import express from 'express';
import mongoose from 'mongoose';
import Product from './models/Product.js';


const app = express();



await mongoose.connect('mongodb://localhost:27017/test')
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.get("/api/products", async (req, res) => {
    try { 
        const products = await Product.find();
        res.status(200).json(products);

    } catch (error) {
        res.status(500).json({ message: "Error fetching products" });
    }
});

 app.post("/api/products", async (req, res) => {
    try {
        const { name, price, description } = req.body;
        const pr = await Product.create({ name, price, description });
        res.status(201).json(pr)
    }
    catch(e) {
        res.status(400).json({shaman: "lol"})
    }
 })

 app.get("/api/products/:id", async (req, res) => {
    
    const product = await Product.findById(req.params.id);
    if(!product) {
        res.status(404).json({ message: "Product not found" });
        return;
    }
    res.status(200).json(product);
 });

 app.delete("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if(!product) {
            res.status(404).json({ message: "Product not found" });
            return;
        }
        res.status(204).json();
    } catch (error) {
        res.status(500).json({ message: "Error deleting product" });
    }
 });


 app.put("/api/products/:id", async (req, res) => {
    try {
        const { name, price, description } = req.body;
         const product = await Product.findByIdAndUpdate(req.params.id, 
            { name, price, description }, 
            { new: true , runValidators: true});
        if (!product) {
            res.status(404).json({ message: "Product not found" });
            return;
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Error updating product" });
    }
 });

 app.patch("/api/products/:id", async (req, res) => {
    try {
        const updates = req.body;
        const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });

        if (!product) {
            res.status(404).json({ message: "LOL KEK SOSO GO Ah Ah Ahhhh Ahh Ahhhhhhh Ahhhhhh AAhhhhh AHhhhhhh Sempai chokopai vrot davay kumvay, dolma davay ..... dalshe menshe" });
            return;
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: "Error updating product" });
    }
 });

app.listen(3000, _ => {
    console.log(`http://localhost:3000`);
})


