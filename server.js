const express =require('express');
const mongoose = require('mongoose');
const dotnenv = require('dotenv');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

dotnenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
 
const PORT = process.env.PORT || 5000;

//configure routes
app.use('/api', require('./routes/orderRoutes'));
console.log("Loaded order routes");

app.use('/api', require('./routes/userRoutes'));
console.log("Loaded user routes");

app.use('/api', require('./routes/productRoutes'));
console.log("Loaded product routes");


// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB connected Successfully')).catch((err) => console.log("mongoDB connection error",err));

//start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

