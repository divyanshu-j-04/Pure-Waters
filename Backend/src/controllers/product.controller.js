const {uploadImage} = require('../services/storage.service')
const productModel = require('../models/product.model')
const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')

const handleCreateProduct = async (req, res) => {
    try {
        const result = await uploadImage(req.file.buffer, req.file.originalname)

        if (result) {
            console.log('Image uploaded successfully:', result);

            const { name, description, price } = req.body;

            const newProduct = await productModel.create({
                name,
                description,
                price,
                image: result.url
            })

            return res.status(201).json({ status: "success", message: 'Product created successfully', data: newProduct, filename: result.fileName });
        }
        else {
            return res.status(500).json({ status: "failed", message: 'Error uploading image' });
        }
    } catch (err) {
        console.error("Error creating product:", err);
        return res.status(500).json({ status: "failed", message: "Failed to create product", error: err.message });
    }
}

const handleGetAllProducts = async (req, res) => {
    try {
        const products = await productModel.find()
        if(products){
            return res.status(200).json({status: "success", message: "Successfully fetched products", productsList: products})
        }
        else{
            return res.status(404).json({status: "failed", message: "No product was found"})
        }
    } catch (err) {
        console.error("Error fetching products:", err);
        return res.status(500).json({ status: "failed", message: "Failed to fetch products", error: err.message });
    }
}

const handleDeleteProduct = async (req, res) => {
    try {
        const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];
        if (!token && !req.user) {
            return res.status(401).json({ status: "failed", message: "Unauthorized" });
        }

        let user = req.user;
        if (!user) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const userId = decoded.id || decoded.userId;
            user = await userModel.findById(userId);
        }

        if (!user) {
            return res.status(404).json({ status: "failed", message: "User not found" });
        }
        if (user.role !== "admin") {
            return res.status(403).json({ status: "failed", message: "Unauthorized: Admin access required" });
        }

        const { productId } = req.params;
        const product = await productModel.findByIdAndDelete(productId);
        if (product) {
            return res.status(200).json({ status: "success", message: "Successfully deleted product", product });
        } else {
            return res.status(404).json({ status: "failed", message: "No product was found" });
        }
    } catch (err) {
        return res.status(500).json({ status: "failed", message: "Failed to delete product", error: err.message });
    }
}

module.exports = { handleCreateProduct, handleGetAllProducts, handleDeleteProduct }