const express = require('express');
const router = express.Router();
const userController =require('../controller/userController');

// Define route for creating a user
router.post('/users', userController.createUser);

router.get('/users/:id', userController.getSingleUser);

router.get('/users', userController.getAllUsers);

router.put('/users/:id', userController.updateUser);

router.delete('/users/:id', userController.deleteUser); 

module.exports = router;
