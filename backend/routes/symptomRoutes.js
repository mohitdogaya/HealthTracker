import express from 'express';
import { 
  createSymptom, 
  getSymptoms, 
  getSymptom, 
  updateSymptomEntry, 
  deleteSymptomEntry,
  getStats 
} from '../controllers/symptomController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

/**
 * Symptom Routes
 * Handles symptom tracking and management
 * All routes require authentication
 */

// Apply authentication middleware to all routes
router.use(authenticateToken);

// Symptom CRUD operations
router.post('/', createSymptom);                    // Create new symptom entry
router.get('/', getSymptoms);                       // Get all user symptoms
router.get('/stats', getStats);                     // Get symptom statistics
router.get('/:id', getSymptom);                     // Get specific symptom entry
router.put('/:id', updateSymptomEntry);             // Update symptom entry
router.delete('/:id', deleteSymptomEntry);          // Delete symptom entry

export default router;
