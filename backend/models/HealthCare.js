import mongoose from 'mongoose';

/**
 * HealthCare Schema
 * Defines the structure for health symptom entries in the database
 */
const healthCareSchema = new mongoose.Schema({
  // Reference to the user who logged this symptom
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required']
  },
  
  // Array of symptoms reported by the user
  symptoms: [{
    type: String,
    required: [true, 'At least one symptom is required'],
    trim: true,
    lowercase: true
  }],
  
  // Additional notes or description
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  
  // Severity level (1-5 scale)
  severity: {
    type: Number,
    min: [1, 'Severity must be at least 1'],
    max: [5, 'Severity cannot exceed 5'],
    default: 3
  },
  
  // Date when symptoms started
  startDate: {
    type: Date,
    default: Date.now
  },
  
  // Whether symptoms are still ongoing
  isOngoing: {
    type: Boolean,
    default: true
  },
  
  // AI-generated suggestion based on symptoms
  suggestion: {
    type: String,
    trim: true
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Create index for efficient querying by user
healthCareSchema.index({ user: 1, createdAt: -1 });

// Create and export the HealthCare model
const HealthCare = mongoose.model('HealthCare', healthCareSchema);
export default HealthCare;
