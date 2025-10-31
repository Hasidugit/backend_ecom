const mongoose =require("mongoose");

const orderschema = new mongoose.Schema(
  {
    name: {
       type: String,
       required: true,
       trim: true,
        
    },
    quantity: {
        type: Number,
        required: true,
        default: 1, 
    },
    totalAmount: {
        type: Number,
        required: true, 
    },
    orderDate: {
        type: Date, 
        default: Date.now,
    },
    shippingAddress: {
        type: String,
        required: true,
    },
    status: {   
        type: String,
        enum: ['pending', 'shipped', 'delivered', 'cancelled'],
        default: 'pending',
    },
    deliveryDate: {
        type: Date,
    },
    
},
{timestamps: true   });



const Order = mongoose.model("Order", orderschema);
module.exports = Order;