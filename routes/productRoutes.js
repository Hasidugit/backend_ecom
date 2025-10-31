const express=require('express');
const router = express.Router();
const productController =require('../controller/productController');    

// Define route for creating a product
router.post('/products', productController.createProduct);
router.get('/products/:id', productController.getSingleProduct);
router.get('/products', productController.getAllProducts);
router.put('/products/:id', productController.updateProduct);
router.delete('/products/:id', productController.deleteProduct);    
module.exports = router;