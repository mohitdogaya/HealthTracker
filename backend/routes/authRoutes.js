import express from 'express';
import { signup, login, getProfile, logout } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

/**
 * Authentication Routes
 * Handles user registration, login, and profile management
 */

// Public routes (no authentication required)
router.post('/signup', signup);           // Register new user
router.post('/login', login);             // Login user

// Protected routes (authentication required)
router.get('/profile', authenticateToken, getProfile);  // Get user profile
router.post('/logout', authenticateToken, logout);      // Logout user

export default router;
