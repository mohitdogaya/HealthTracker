import HealthCare from '../models/HealthCare.js';

/**
 * Symptom Service
 * Contains business logic for symptom-related operations
 */

/**
 * Generate health suggestions based on symptoms
 * @param {Array} symptoms - Array of symptom strings
 * @returns {string} - Generated suggestion
 */
const generateSuggestion = (symptoms) => {
  // Convert symptoms to lowercase for case-insensitive matching
  const lowerSymptoms = symptoms.map(s => s.toLowerCase());
  
  // Define suggestion rules
  const rules = [
    {
      condition: (symptoms) => 
        symptoms.includes('fever') && symptoms.includes('cough'),
      suggestion: 'Monitor your temperature regularly, get plenty of rest, stay hydrated, and consult a doctor if fever exceeds 38°C or symptoms worsen.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('fever') && symptoms.includes('headache'),
      suggestion: 'Rest in a cool environment, stay hydrated, monitor temperature, and seek medical attention if fever persists or headache becomes severe.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('cough') && symptoms.includes('shortness of breath'),
      suggestion: 'Avoid irritants, use a humidifier, rest, and consult a healthcare provider immediately if breathing becomes difficult.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('headache') && symptoms.includes('nausea'),
      suggestion: 'Rest in a dark, quiet room, stay hydrated, avoid strong smells, and consult a doctor if symptoms persist or worsen.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('fever'),
      suggestion: 'Monitor your temperature, rest, stay hydrated, and consult a doctor if fever exceeds 38°C or persists for more than 3 days.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('cough'),
      suggestion: 'Stay hydrated, use throat lozenges, avoid irritants, and consult a doctor if cough persists for more than a week or worsens.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('headache'),
      suggestion: 'Rest in a quiet, dark room, stay hydrated, avoid stress, and consult a doctor if headache is severe or persistent.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('fatigue') || symptoms.includes('tiredness'),
      suggestion: 'Ensure adequate sleep, maintain a balanced diet, stay hydrated, and consult a doctor if fatigue persists despite rest.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('nausea') || symptoms.includes('vomiting'),
      suggestion: 'Eat small, bland meals, stay hydrated, avoid strong smells, and consult a doctor if vomiting persists or you cannot keep fluids down.'
    },
    {
      condition: (symptoms) => 
        symptoms.includes('chest pain') || symptoms.includes('chest discomfort'),
      suggestion: 'Seek immediate medical attention. Chest pain can be serious and should be evaluated by a healthcare professional right away.'
    }
  ];

  // Find the first matching rule
  for (const rule of rules) {
    if (rule.condition(lowerSymptoms)) {
      return rule.suggestion;
    }
  }

  // Default suggestion if no specific rules match
  return 'Monitor your symptoms, rest, stay hydrated, and consult a healthcare provider if symptoms persist or worsen.';
};

/**
 * Create a new symptom entry
 * @param {Object} symptomData - Symptom data
 * @returns {Object} - Created symptom entry with suggestion
 */
export const createSymptomEntry = async (symptomData) => {
  try {
    // Generate suggestion based on symptoms
    const suggestion = generateSuggestion(symptomData.symptoms);

    // Create new symptom entry
    const symptomEntry = new HealthCare({
      ...symptomData,
      suggestion
    });

    // Save to database
    const savedEntry = await symptomEntry.save();

    // Populate user data
    await savedEntry.populate('user', 'name email');

    return savedEntry;
  } catch (error) {
    throw new Error(`Failed to create symptom entry: ${error.message}`);
  }
};

/**
 * Get all symptoms for a specific user
 * @param {string} userId - User's ID
 * @param {Object} options - Query options (limit, skip, sort)
 * @returns {Array} - Array of symptom entries
 */
export const getUserSymptoms = async (userId, options = {}) => {
  try {
    const {
      limit = 10,
      skip = 0,
      sort = { createdAt: -1 } // Most recent first
    } = options;

    const symptoms = await HealthCare.find({ user: userId })
      .populate('user', 'name email')
      .sort(sort)
      .limit(limit)
      .skip(skip);

    return symptoms;
  } catch (error) {
    throw new Error(`Failed to get user symptoms: ${error.message}`);
  }
};

/**
 * Get a specific symptom entry by ID
 * @param {string} symptomId - Symptom entry ID
 * @param {string} userId - User's ID (for authorization)
 * @returns {Object} - Symptom entry
 */
export const getSymptomById = async (symptomId, userId) => {
  try {
    const symptom = await HealthCare.findOne({ 
      _id: symptomId, 
      user: userId 
    }).populate('user', 'name email');

    if (!symptom) {
      throw new Error('Symptom entry not found');
    }

    return symptom;
  } catch (error) {
    throw new Error(`Failed to get symptom: ${error.message}`);
  }
};

/**
 * Update a symptom entry
 * @param {string} symptomId - Symptom entry ID
 * @param {string} userId - User's ID (for authorization)
 * @param {Object} updateData - Data to update
 * @returns {Object} - Updated symptom entry
 */
export const updateSymptom = async (symptomId, userId, updateData) => {
  try {
    // If symptoms are being updated, regenerate suggestion
    if (updateData.symptoms) {
      updateData.suggestion = generateSuggestion(updateData.symptoms);
    }

    const symptom = await HealthCare.findOneAndUpdate(
      { _id: symptomId, user: userId },
      updateData,
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    if (!symptom) {
      throw new Error('Symptom entry not found');
    }

    return symptom;
  } catch (error) {
    throw new Error(`Failed to update symptom: ${error.message}`);
  }
};

/**
 * Delete a symptom entry
 * @param {string} symptomId - Symptom entry ID
 * @param {string} userId - User's ID (for authorization)
 * @returns {boolean} - Success status
 */
export const deleteSymptom = async (symptomId, userId) => {
  try {
    const result = await HealthCare.findOneAndDelete({ 
      _id: symptomId, 
      user: userId 
    });

    if (!result) {
      throw new Error('Symptom entry not found');
    }

    return true;
  } catch (error) {
    throw new Error(`Failed to delete symptom: ${error.message}`);
  }
};

/**
 * Get symptom statistics for a user
 * @param {string} userId - User's ID
 * @returns {Object} - Statistics object
 */
export const getSymptomStats = async (userId) => {
  try {
    const stats = await HealthCare.aggregate([
      { $match: { user: userId } },
      {
        $group: {
          _id: null,
          totalEntries: { $sum: 1 },
          averageSeverity: { $avg: '$severity' },
          ongoingSymptoms: {
            $sum: { $cond: ['$isOngoing', 1, 0] }
          }
        }
      }
    ]);

    return stats[0] || {
      totalEntries: 0,
      averageSeverity: 0,
      ongoingSymptoms: 0
    };
  } catch (error) {
    throw new Error(`Failed to get symptom stats: ${error.message}`);
  }
};
