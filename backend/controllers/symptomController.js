import { 
  createSymptomEntry, 
  getUserSymptoms, 
  getSymptomById, 
  updateSymptom, 
  deleteSymptom,
  getSymptomStats 
} from '../services/symptomService.js';

/**
 * Symptom Controller
 * Handles HTTP requests related to symptom tracking
 */

/**
 * Create a new symptom entry
 * POST /api/symptoms
 */
export const createSymptom = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { symptoms, notes, severity, startDate, isOngoing } = req.body;

    // Validate required fields
    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one symptom is required'
      });
    }

    // Validate symptoms array
    const validSymptoms = symptoms.filter(s => s && s.trim().length > 0);
    if (validSymptoms.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid symptoms'
      });
    }

    // Prepare symptom data
    const symptomData = {
      user: userId,
      symptoms: validSymptoms,
      notes: notes || '',
      severity: severity || 3,
      startDate: startDate ? new Date(startDate) : new Date(),
      isOngoing: isOngoing !== undefined ? isOngoing : true
    };

    // Create symptom entry
    const symptomEntry = await createSymptomEntry(symptomData);

    res.status(201).json({
      success: true,
      message: 'Symptom entry created successfully',
      data: { symptomEntry }
    });

  } catch (error) {
    console.error('Create symptom error:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'Failed to create symptom entry',
      error: error.message
    });
  }
};

/**
 * Get all symptoms for the current user
 * GET /api/symptoms
 */
export const getSymptoms = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { limit = 10, skip = 0, sort = 'desc' } = req.query;

    // Parse query parameters
    const options = {
      limit: parseInt(limit),
      skip: parseInt(skip),
      sort: sort === 'asc' ? { createdAt: 1 } : { createdAt: -1 }
    };

    // Get user symptoms
    const symptoms = await getUserSymptoms(userId, options);

    res.status(200).json({
      success: true,
      message: 'Symptoms retrieved successfully',
      data: { symptoms }
    });

  } catch (error) {
    console.error('Get symptoms error:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'Failed to get symptoms',
      error: error.message
    });
  }
};

/**
 * Get a specific symptom entry
 * GET /api/symptoms/:id
 */
export const getSymptom = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    const symptom = await getSymptomById(id, userId);

    res.status(200).json({
      success: true,
      message: 'Symptom retrieved successfully',
      data: { symptom }
    });

  } catch (error) {
    console.error('Get symptom error:', error.message);
    
    if (error.message.includes('not found')) {
      return res.status(404).json({
        success: false,
        message: 'Symptom entry not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to get symptom',
      error: error.message
    });
  }
};

/**
 * Update a symptom entry
 * PUT /api/symptoms/:id
 */
export const updateSymptomEntry = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;
    const updateData = req.body;

    // Validate symptoms if provided
    if (updateData.symptoms) {
      if (!Array.isArray(updateData.symptoms) || updateData.symptoms.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'At least one symptom is required'
        });
      }

      const validSymptoms = updateData.symptoms.filter(s => s && s.trim().length > 0);
      if (validSymptoms.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Please provide valid symptoms'
        });
      }
      updateData.symptoms = validSymptoms;
    }

    // Update symptom entry
    const symptom = await updateSymptom(id, userId, updateData);

    res.status(200).json({
      success: true,
      message: 'Symptom updated successfully',
      data: { symptom }
    });

  } catch (error) {
    console.error('Update symptom error:', error.message);
    
    if (error.message.includes('not found')) {
      return res.status(404).json({
        success: false,
        message: 'Symptom entry not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update symptom',
      error: error.message
    });
  }
};

/**
 * Delete a symptom entry
 * DELETE /api/symptoms/:id
 */
export const deleteSymptomEntry = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { id } = req.params;

    await deleteSymptom(id, userId);

    res.status(200).json({
      success: true,
      message: 'Symptom deleted successfully'
    });

  } catch (error) {
    console.error('Delete symptom error:', error.message);
    
    if (error.message.includes('not found')) {
      return res.status(404).json({
        success: false,
        message: 'Symptom entry not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to delete symptom',
      error: error.message
    });
  }
};

/**
 * Get symptom statistics for the current user
 * GET /api/symptoms/stats
 */
export const getStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    const stats = await getSymptomStats(userId);

    res.status(200).json({
      success: true,
      message: 'Statistics retrieved successfully',
      data: { stats }
    });

  } catch (error) {
    console.error('Get stats error:', error.message);
    
    res.status(500).json({
      success: false,
      message: 'Failed to get statistics',
      error: error.message
    });
  }
};
