import React, { useState, useEffect } from 'react';
import { Plus, Activity, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar.jsx';
import SymptomForm from '../components/SymptomForm.jsx';
import SymptomList from '../components/SymptomList.jsx';
import SuggestionBox from '../components/SuggestionBox.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getSymptoms, createSymptom, updateSymptom, deleteSymptom, getSymptomStats } from '../api/symptoms.js';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [symptoms, setSymptoms] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingSymptom, setEditingSymptom] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Load symptoms and stats on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Load symptoms and statistics
  const loadData = async () => {
    try {
      setLoading(true);
      const [symptomsResponse, statsResponse] = await Promise.all([
        getSymptoms({ limit: 20 }),
        getSymptomStats()
      ]);

      if (symptomsResponse.success) {
        setSymptoms(symptomsResponse.data.symptoms);
      }

      if (statsResponse.success) {
        setStats(statsResponse.data.stats);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleFormSubmit = async (formData) => {
    try {
      setFormLoading(true);

      if (editingSymptom) {
        // Update existing symptom
        const response = await updateSymptom(editingSymptom._id, formData);
        if (response.success) {
          setSymptoms(prev => prev.map(s => 
            s._id === editingSymptom._id ? response.data.symptom : s
          ));
          toast.success('Symptom updated successfully');
        }
      } else {
        // Create new symptom
        const response = await createSymptom(formData);
        if (response.success) {
          setSymptoms(prev => [response.data.symptomEntry, ...prev]);
          toast.success('Symptom logged successfully');
        }
      }

      setShowForm(false);
      setEditingSymptom(null);
      loadData(); // Reload stats
    } catch (error) {
      console.error('Error saving symptom:', error);
      toast.error(error.message || 'Failed to save symptom');
    } finally {
      setFormLoading(false);
    }
  };

  // Handle edit symptom
  const handleEditSymptom = (symptom) => {
    setEditingSymptom(symptom);
    setShowForm(true);
  };

  // Handle delete symptom
  const handleDeleteSymptom = async (symptomId) => {
    if (window.confirm('Are you sure you want to delete this symptom entry?')) {
      try {
        const response = await deleteSymptom(symptomId);
        if (response.success) {
          setSymptoms(prev => prev.filter(s => s._id !== symptomId));
          toast.success('Symptom deleted successfully');
          loadData(); // Reload stats
        }
      } catch (error) {
        console.error('Error deleting symptom:', error);
        toast.error(error.message || 'Failed to delete symptom');
      }
    }
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setShowForm(false);
    setEditingSymptom(null);
  };

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Track your health symptoms and get personalized recommendations.
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Activity className="h-8 w-8 text-primary-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Total Entries</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.totalEntries}</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-8 w-8 text-health-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Avg. Severity</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {stats.averageSeverity ? stats.averageSeverity.toFixed(1) : '0.0'}/5
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-8 w-8 text-orange-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Ongoing Symptoms</p>
                  <p className="text-2xl font-semibold text-gray-900">{stats.ongoingSymptoms}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-1">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingSymptom ? 'Edit Symptom' : 'Log New Symptom'}
                </h2>
                {!showForm && !editingSymptom && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Symptom</span>
                  </button>
                )}
              </div>

              {showForm || editingSymptom ? (
                <SymptomForm
                  onSubmit={handleFormSubmit}
                  loading={formLoading}
                  initialData={editingSymptom}
                />
              ) : (
                <div className="text-center py-8">
                  <Activity className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">Ready to log your symptoms?</p>
                  <button
                    onClick={() => setShowForm(true)}
                    className="btn-primary"
                  >
                    Start Logging
                  </button>
                </div>
              )}

              {(showForm || editingSymptom) && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={handleFormCancel}
                    className="btn-secondary w-full"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Symptoms List */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Symptoms</h2>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>Last 20 entries</span>
                </div>
              </div>

              <SymptomList
                symptoms={symptoms}
                onEdit={handleEditSymptom}
                onDelete={handleDeleteSymptom}
                loading={loading}
              />
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-8">
          <div className="card bg-blue-50 border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Health Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-800">
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p>Log symptoms as soon as you notice them for better tracking accuracy.</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p>Be specific about your symptoms to get more accurate health suggestions.</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p>Update your symptom entries if conditions change or improve.</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <p>Consult a healthcare professional for serious or persistent symptoms.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
