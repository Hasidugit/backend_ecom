const oder = require("../models/ordermodel");

// Create Order
exports.createOrder = async (req, res) => {
    try {
        const order = new oder(req.body);
        const savedOrder = await order.save();
        res.status(201).json(savedOrder);
    } catch (error) {
        res.status(400).json({ message: "Server Error" });
    }   
};

// Get Single Order
exports.getSingleOrder = async (req, res) => {
    try {
        const orderId = req.params.id.trim();
        const order = await oder.findById(orderId);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }   
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};  
// Get All Orders
exports.getAllOrders = async (req, res) => {
    try {   
        const orders = await oder.find();
        res.status(200).json(orders);
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }               
};  
// Update Order     
exports.updateOrder = async (req, res) => {
    try {
        const orderId = req.params.id.trim();
        const order = await oder.findByIdAndUpdate  
        (orderId, req.body, { 
            new: true,
            runValidators: true
        }); 
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }   
        res.status(200).json(order);
    }           


    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }               
};
// Delete Order
exports.deleteOrder = async (req, res) => {
    try {           
        const orderId = req.params.id.trim();
        const order = await oder.findByIdAndDelete(orderId);        
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }   
        res.status(200).json({ message: "Order deleted successfully" });
    }   
    catch (error) {
        res.status(500).json({ message: "Server Error" });
    }               
}   