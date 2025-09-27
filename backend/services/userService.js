import User from '../models/User.js';
import jwt from 'jsonwebtoken';

/**
 * User Service
 * Contains business logic for user-related operations
 */

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Object} - Created user data (without password)
 */
export const registerUser = async (userData) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Create new user
    const user = new User({
      name: userData.name,
      email: userData.email,
      password: userData.password
    });

    // Save user to database
    const savedUser = await user.save();

    // Return user data without password
    const userResponse = {
      _id: savedUser._id,
      name: savedUser.name,
      email: savedUser.email,
      createdAt: savedUser.createdAt
    };

    return userResponse;
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};

/**
 * Authenticate user login
 * @param {string} email - User's email
 * @param {string} password - User's password
 * @returns {Object} - User data and JWT token
 */
export const loginUser = async (email, password) => {
  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: user._id,
        email: user.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' } // Token expires in 7 days
    );

    // Return user data and token
    return {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      },
      token
    };
  } catch (error) {
    throw new Error(`Login failed: ${error.message}`);
  }
};

/**
 * Get user by ID
 * @param {string} userId - User's ID
 * @returns {Object} - User data (without password)
 */
export const getUserById = async (userId) => {
  try {
    const user = await User.findById(userId).select('-password');
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  } catch (error) {
    throw new Error(`Failed to get user: ${error.message}`);
  }
};

/**
 * Update user profile
 * @param {string} userId - User's ID
 * @param {Object} updateData - Data to update
 * @returns {Object} - Updated user data
 */
export const updateUser = async (userId, updateData) => {
  try {
    // Remove password from update data if present
    delete updateData.password;
    
    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      throw new Error('User not found');
    }

    return user;
  } catch (error) {
    throw new Error(`Failed to update user: ${error.message}`);
  }
};
