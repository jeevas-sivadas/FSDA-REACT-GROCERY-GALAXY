require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const helmet = require("helmet");
const morgan = require("morgan");
require("express-async-errors"); // Handles async errors automatically

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/Berry_Template";

// Ensure 'uploads' directory exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Middleware
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:3000", "https://yourdomain.com"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(morgan("dev"));
app.use("/uploads", express.static(uploadDir)); // Serve uploaded images

// Connect to MongoDB with retry logic
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("✅ Database Connected...");
    } catch (error) {
        console.error("❌ Database Connection Failed:", error);
        setTimeout(connectDB, 5000); // Retry after 5 seconds
    }
};
connectDB();

// Multer storage config for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}${path.extname(file.originalname)}`);
    },
});
const upload = multer({ 
    storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // Limit file size to 2MB
});

// Product Schema & Model
const ProductSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    rating: { type: Number, required: true, min: 0, max: 5 },
    category: { type: String, required: true },
    thumbnail: { type: String },
}, { timestamps: true });
const Product = mongoose.model("Product", ProductSchema);

// 📌 Upload Image Route
app.post("/api/upload", upload.single("thumbnail"), (req, res) => {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    res.json({ filePath: `/uploads/${req.file.filename}` });
});

// 📌 Get All Products with Pagination & Filtering
app.get("/api/products", async (req, res) => {
    try {
        let { page = 1, limit = 50, category } = req.query;
        page = parseInt(page);
        limit = parseInt(limit);
        const skip = (page - 1) * limit;

        const query = category ? { category } : {};
        const [products, totalProducts] = await Promise.all([
            Product.find(query).skip(skip).limit(limit),
            Product.countDocuments(query),
        ]);

        res.json({ 
            products, 
            totalPages: Math.ceil(totalProducts / limit), 
            currentPage: page 
        });
    } catch (error) {
        console.error("❌ Error fetching products:", error);
        res.status(500).json({ message: "Error fetching products", error });
    }
});

// 📌 Get Single Product by ID
app.get("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(product);
    } catch (error) {
        console.error("❌ Error fetching product:", error);
        res.status(500).json({ message: "Error fetching product", error });
    }
});

// 📌 Add a New Product
app.post("/api/products", async (req, res) => {
    try {
        const { title, category, description, price, rating, thumbnail } = req.body;
        if (!title || !category || !description || !price || !rating) {
            return res.status(400).json({ message: "Missing required fields" });
        }
        const newProduct = new Product({ title, category, description, price, rating, thumbnail: thumbnail || "" });
        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        console.error("❌ Error adding product:", error);
        res.status(500).json({ message: "Error adding product", error });
    }
});

// 📌 Update a Product
app.put("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }
        const updatedProduct = await Product.findByIdAndUpdate(id, { $set: req.body }, { new: true, runValidators: true });
        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json(updatedProduct);
    } catch (error) {
        console.error("❌ Error updating product:", error);
        res.status(500).json({ message: "Error updating product", error });
    }
});

// 📌 Delete a Product
app.delete("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid product ID" });
        }
        const deletedProduct = await Product.findByIdAndDelete(id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully", deletedProduct });
    } catch (error) {
        console.error("❌ Error deleting product:", error);
        res.status(500).json({ message: "Error deleting product", error });
    }
});

// 📌 Global Error Handler
app.use((err, req, res, next) => {
    console.error("❌ Unexpected Error:", err);
    res.status(500).json({ message: "Internal Server Error", error: err.message });
});

// Start Server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
