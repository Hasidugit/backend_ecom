
const Product = require("../models/productmodel");  
//create product controller functions heree 

exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body);  
        //store in db
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: "Server Error" });
    }   };

    exports.getSingleProduct = async (req, res) => {
        try {
            const productId = req.params.id.trim();
            const product = await Product.findById(productId); 

            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }

            res.status(200).json(product);
        } catch (error) {
            res.status(500).json({ message: "Server Error" });
        }
    };
    // get all products
    exports.getAllProducts = async (req, res) => {
        try {
            const products = await Product.find();
            res.status(200).json(products);
        }
        catch (error) {
            res.status(500).json({ message: "Server Error" });
        }   
    };
    //update a product
    exports.updateProduct = async (req, res) => {
        try {
            const productId = req.params.id.trim();
            const product = await Product.findByIdAndUpdate(productId, req.body, { 
                new: true,
                runValidators: true});      
            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }   
            res.status(200).json(product);
        }
        catch (error) {
            res.status(500).json({ message: "Server Error" });
        }           
    };  
    //delete a product
    exports.deleteProduct = async (req, res) => {
        try {           
            const productId = req.params.id.trim();
            const product = await Product.findByIdAndDelete(productId);

            if (!product) {
                return res.status(404).json({ message: "Product not found" });
            }   
            res.status(200).json({ message: "Product deleted successfully" });
        }
        catch (error) {
            res.status(500).json({ message: "Server Error" });
        }               
    };

    // //delete all products
    // exports.deleteAllProducts = async (req, res) => {
    // try {
    //     await Product.deleteMany({});
    //     res.status(200).json({ message: "All products deleted successfully" }); 
    // } catch (error) {
    //     res.status(500).json({ message: "Server Error" });
    // }        }         
