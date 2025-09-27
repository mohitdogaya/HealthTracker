import React from 'react';
import { Lightbulb, CheckCircle, AlertTriangle } from 'lucide-react';

const SuggestionBox = ({ suggestion, type = 'info' }) => {
  if (!suggestion) return null;

  // Get icon and colors based on type
  const getTypeInfo = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          iconColor: 'text-green-600',
          titleColor: 'text-green-900',
          textColor: 'text-green-800'
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          iconColor: 'text-yellow-600',
          titleColor: 'text-yellow-900',
          textColor: 'text-yellow-800'
        };
      case 'error':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          iconColor: 'text-red-600',
          titleColor: 'text-red-900',
          textColor: 'text-red-800'
        };
      default:
        return {
          icon: Lightbulb,
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          iconColor: 'text-blue-600',
          titleColor: 'text-blue-900',
          textColor: 'text-blue-800'
        };
    }
  };

  const typeInfo = getTypeInfo(type);
  const Icon = typeInfo.icon;

  return (
    <div className={`${typeInfo.bgColor} ${typeInfo.borderColor} border rounded-lg p-4`}>
      <div className="flex items-start space-x-3">
        <Icon className={`h-5 w-5 ${typeInfo.iconColor} mt-0.5 flex-shrink-0`} />
        <div className="flex-1">
          <h4 className={`text-sm font-medium ${typeInfo.titleColor} mb-1`}>
            Health Recommendation
          </h4>
          <p className={`text-sm ${typeInfo.textColor} leading-relaxed`}>
            {suggestion}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuggestionBox;
