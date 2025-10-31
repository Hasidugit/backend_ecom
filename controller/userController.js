
const User = require("../models/usermodel"); 
//create user controller functions here
exports.createUser =async (req, res) => {
    try{
        const user=new User(req.body);

        //store in db
        const savedUser=await user.save();
        res.status(201).json(savedUser);

    }catch(error){
        res.status(400).json({message:"Server Error"});
    }   };

exports.getSingleUser = async (req, res) => {
    try {
        const userId = req.params.id.trim();
        // FIX: Assign the result of findById to the 'user' variable
        const user = await User.findById(userId); 

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        // FIX: Send a successful response
        res.status(200).json(user);

    } catch (error) {
        // Send a 500 status for database/server errors in a GET request
        // console.error(error); // Recommended for debugging
        res.status(500).json({ message: "Server Error" });
    }
};

// get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        
        // FIX: Send the successful response with the data
        res.status(200).json(users);
    }
    catch (error) {
        // console.error(error); // Recommended for debugging
        res.status(500).json({ message: "Server Error" });
    }
};

//update a user
exports.updateUser = async (req, res) => {
    try {
        const userId = req.params.id.trim();
        const user = await User.findByIdAndUpdate(userId, req.body, { 
            new: true,
            runValidators: true});

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        // FIX: Send the successful response with the updated user
        res.status(200).json(user); 

    } catch (error) {
        // console.error(error); // Recommended for debugging
        // Use 400 for validation errors, 500 for general server/DB errors
        res.status(400).json({ message: "Server Error" }); 
    }
};

//delete a user
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id.trim();
        const user = await User.findByIdAndDelete(userId);

        if(!user){
            return res.status(404).json({ message: "User not found" });
        } else {
            // FIX: Send a successful response after deletion
            res.status(200).json({ message: "User deleted successfully" });
        }
    }catch (error) {
        // console.error(error); // Recommended for debugging
        res.status(500).json({ message: "Server Error" });
    }
};