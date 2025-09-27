import React, { useState } from 'react';
import { Calendar, Clock, AlertCircle, Edit, Trash2, CheckCircle } from 'lucide-react';

const SymptomList = ({ symptoms, onEdit, onDelete, loading = false }) => {
  const [expandedId, setExpandedId] = useState(null);

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Format time
  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Get severity info
  const getSeverityInfo = (severity) => {
    if (severity <= 2) {
      return { label: 'Mild', color: 'text-green-600', bgColor: 'bg-green-100' };
    } else if (severity <= 3) {
      return { label: 'Moderate', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    } else {
      return { label: 'Severe', color: 'text-red-600', bgColor: 'bg-red-100' };
    }
  };

  // Toggle expanded state
  const toggleExpanded = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!symptoms || symptoms.length === 0) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No symptoms logged yet</h3>
        <p className="text-gray-500">Start tracking your health by logging your first symptom entry.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {symptoms.map((symptom) => {
        const severityInfo = getSeverityInfo(symptom.severity);
        const isExpanded = expandedId === symptom._id;

        return (
          <div key={symptom._id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {symptom.symptoms.join(', ')}
                  </h3>
                  {symptom.isOngoing && (
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                      <Clock className="h-3 w-3 mr-1" />
                      Ongoing
                    </span>
                  )}
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(symptom.startDate)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{formatTime(symptom.createdAt)}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${severityInfo.bgColor} ${severityInfo.color}`}>
                    {severityInfo.label} ({symptom.severity}/5)
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => onEdit(symptom)}
                  className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors duration-200"
                  title="Edit entry"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onDelete(symptom._id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  title="Delete entry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleExpanded(symptom._id)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  title={isExpanded ? "Collapse" : "Expand"}
                >
                  <AlertCircle className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {/* Expanded Content */}
            {isExpanded && (
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-4">
                {/* Notes */}
                {symptom.notes && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Notes:</h4>
                    <p className="text-sm text-gray-600">{symptom.notes}</p>
                  </div>
                )}

                {/* Suggestion */}
                {symptom.suggestion && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-medium text-blue-900 mb-1">Health Suggestion:</h4>
                        <p className="text-sm text-blue-800">{symptom.suggestion}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Additional Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Created:</span>
                    <span className="ml-2 text-gray-600">
                      {formatDate(symptom.createdAt)} at {formatTime(symptom.createdAt)}
                    </span>
                  </div>
                  {symptom.updatedAt !== symptom.createdAt && (
                    <div>
                      <span className="font-medium text-gray-700">Last Updated:</span>
                      <span className="ml-2 text-gray-600">
                        {formatDate(symptom.updatedAt)} at {formatTime(symptom.updatedAt)}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SymptomList;
