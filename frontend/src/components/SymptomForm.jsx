import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const SymptomForm = ({ onSubmit, loading = false, initialData = null }) => {
  const [formData, setFormData] = useState({
    symptoms: initialData?.symptoms || [''],
    notes: initialData?.notes || '',
    severity: initialData?.severity || 3,
    isOngoing: initialData?.isOngoing ?? true,
    startDate: initialData?.startDate ? new Date(initialData.startDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
  });

  const [errors, setErrors] = useState({});

  // Add new symptom input
  const addSymptom = () => {
    setFormData(prev => ({
      ...prev,
      symptoms: [...prev.symptoms, '']
    }));
  };

  // Remove symptom input
  const removeSymptom = (index) => {
    if (formData.symptoms.length > 1) {
      setFormData(prev => ({
        ...prev,
        symptoms: prev.symptoms.filter((_, i) => i !== index)
      }));
    }
  };

  // Update symptom value
  const updateSymptom = (index, value) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.map((symptom, i) => i === index ? value : symptom)
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    const newErrors = {};
    
    // Filter out empty symptoms
    const validSymptoms = formData.symptoms.filter(s => s.trim() !== '');
    
    if (validSymptoms.length === 0) {
      newErrors.symptoms = 'At least one symptom is required';
    }
    
    if (formData.severity < 1 || formData.severity > 5) {
      newErrors.severity = 'Severity must be between 1 and 5';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit({
        ...formData,
        symptoms: validSymptoms
      });
    }
  };

  // Get severity color class
  const getSeverityColor = (severity) => {
    if (severity <= 2) return 'text-green-600';
    if (severity <= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Symptoms */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Symptoms *
        </label>
        <div className="space-y-2">
          {formData.symptoms.map((symptom, index) => (
            <div key={index} className="flex items-center space-x-2">
              <input
                type="text"
                value={symptom}
                onChange={(e) => updateSymptom(index, e.target.value)}
                placeholder="Enter a symptom (e.g., fever, headache, cough)"
                className="input-field flex-1"
              />
              {formData.symptoms.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeSymptom(index)}
                  className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
        
        {errors.symptoms && (
          <p className="mt-1 text-sm text-red-600">{errors.symptoms}</p>
        )}
        
        <button
          type="button"
          onClick={addSymptom}
          className="mt-2 flex items-center space-x-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          <span>Add another symptom</span>
        </button>
      </div>

      {/* Severity */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Severity Level *
        </label>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="1"
            max="5"
            value={formData.severity}
            onChange={(e) => setFormData(prev => ({ ...prev, severity: parseInt(e.target.value) }))}
            className="flex-1"
          />
          <span className={`text-lg font-semibold ${getSeverityColor(formData.severity)}`}>
            {formData.severity}
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Mild</span>
          <span>Moderate</span>
          <span>Severe</span>
        </div>
        {errors.severity && (
          <p className="mt-1 text-sm text-red-600">{errors.severity}</p>
        )}
      </div>

      {/* Start Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          When did symptoms start?
        </label>
        <input
          type="date"
          value={formData.startDate}
          onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
          className="input-field"
        />
      </div>

      {/* Ongoing Status */}
      <div className="flex items-center">
        <input
          type="checkbox"
          id="isOngoing"
          checked={formData.isOngoing}
          onChange={(e) => setFormData(prev => ({ ...prev, isOngoing: e.target.checked }))}
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
        />
        <label htmlFor="isOngoing" className="ml-2 block text-sm text-gray-700">
          Symptoms are still ongoing
        </label>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Notes
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          placeholder="Any additional details about your symptoms..."
          rows={3}
          className="input-field resize-none"
        />
      </div>

      {/* Submit Button */}
      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={() => setFormData({
            symptoms: [''],
            notes: '',
            severity: 3,
            isOngoing: true,
            startDate: new Date().toISOString().split('T')[0],
          })}
          className="btn-secondary"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Saving...' : (initialData ? 'Update Entry' : 'Log Symptoms')}
        </button>
      </div>
    </form>
  );
};

export default SymptomForm;
