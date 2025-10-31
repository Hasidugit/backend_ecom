const mongoose =require("mongoose");
const { dropSearchIndex } = require("./usermodel");

const productSchema = new mongoose.Schema(
  {
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,},
    price:{
        type: Number,
        required: true,
    },
    category: {
        type: String,
        required: true,
        trim: true,
        
    },
    stock: {
        type: Number,
        required: true,},
    image: {
        type: Array,
        default: [],

    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        
    },

},
{timestamps: true   });


productSchema.index({ name: 'text', description: 'text' });


const Product = mongoose.model("Product", productSchema);

module.exports = Product;