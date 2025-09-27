import axiosInstance from './axiosInstance.js';

/**
 * Symptoms API functions
 * Handles symptom tracking and management
 */

// Create a new symptom entry
export const createSymptom = async (symptomData) => {
  try {
    const response = await axiosInstance.post('/symptoms', symptomData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to create symptom entry');
  }
};

// Get all symptoms for the current user
export const getSymptoms = async (params = {}) => {
  try {
    const response = await axiosInstance.get('/symptoms', { params });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get symptoms');
  }
};

// Get a specific symptom entry
export const getSymptom = async (symptomId) => {
  try {
    const response = await axiosInstance.get(`/symptoms/${symptomId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get symptom');
  }
};

// Update a symptom entry
export const updateSymptom = async (symptomId, updateData) => {
  try {
    const response = await axiosInstance.put(`/symptoms/${symptomId}`, updateData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to update symptom');
  }
};

// Delete a symptom entry
export const deleteSymptom = async (symptomId) => {
  try {
    const response = await axiosInstance.delete(`/symptoms/${symptomId}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete symptom');
  }
};

// Get symptom statistics
export const getSymptomStats = async () => {
  try {
    const response = await axiosInstance.get('/symptoms/stats');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get statistics');
  }
};
