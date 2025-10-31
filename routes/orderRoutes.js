const express=require('express');
const router = express.Router();
const orderController =require('../controller/orderController');


// Define route for creating an order
router.post('/orders', orderController.createOrder);
router.get('/orders/:id', orderController.getSingleOrder);
router.get('/orders', orderController.getAllOrders);
router.put('/orders/:id', orderController.updateOrder);
router.delete('/orders/:id', orderController.deleteOrder);  

module.exports = router;