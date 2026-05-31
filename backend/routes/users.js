const express = require('express');
const User = require('../models/User');
const { createUser, getAllUsers, getUserById,updateUser,updateUserPassword,deleteUser, loginUser } = require('../controllers/userController');

const router = express.Router();

// Get all users
router.get('/', getAllUsers);

// Get user by ID
router.get('/:id', getUserById);
 
// Create new user
router.post('/', createUser);

// Update user
router.put('/:id', updateUser);

// Update user password
router.put('/:id/password', updateUserPassword);

// Delete user
router.delete('/:id', deleteUser);

// Login user
router.post('/login', loginUser);

module.exports = router;