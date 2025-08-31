import React from 'react';
import { OptimizationParams } from '@/types';
import { Settings, Zap, MapPin, BarChart3, Sliders } from 'lucide-react';

interface ParameterControlsProps {
  params: OptimizationParams;
  onParamsChange: (params: OptimizationParams) => void;
  onOptimize: () => void;
  loading: boolean;
}

export const ParameterControls: React.FC<ParameterControlsProps> = ({
  params,
  onParamsChange,
  onOptimize,
  loading,
}) => {
  const handleChange = (key: keyof OptimizationParams, value: number) => {
    onParamsChange({ ...params, [key]: value });
  };

  const validateParams = () => {
    if (params.k_gateways > params.n_sensors) {
      return 'Number of gateways cannot exceed number of sensors';
    }
    if (params.field_size <= 0 || params.n_sensors <= 0 || params.k_gateways <= 0) {
      return 'All parameters must be positive';
    }
    return null;
  };

  const validationError = validateParams();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Settings className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900">Simulation Parameters</h2>
      </div>

      <div className="space-y-6">
        {/* Field Size */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4" />
            <span>Field Size (meters)</span>
          </label>
          <input
            type="number"
            value={params.field_size}
            onChange={(e) => handleChange('field_size', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="1000"
            max="200000"
            step="1000"
          />
          <p className="text-xs text-gray-500 mt-1">
            Size of the deployment area (1,000 - 200,000 meters)
          </p>
        </div>

        {/* Number of Sensors */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>Number of Sensors</span>
          </label>
          <input
            type="number"
            value={params.n_sensors}
            onChange={(e) => handleChange('n_sensors', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="2"
            max="100"
            step="1"
          />
          <p className="text-xs text-gray-500 mt-1">
            IoT sensors to be deployed (2 - 100)
          </p>
        </div>

        {/* Number of Gateways */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span>Number of Gateways</span>
          </label>
          <input
            type="number"
            value={params.k_gateways}
            onChange={(e) => handleChange('k_gateways', parseInt(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="1"
            max="20"
            step="1"
          />
          <p className="text-xs text-gray-500 mt-1">
            Gateway nodes to optimize (1 - 20, must ≤ sensors)
          </p>
        </div>

        {/* Alpha Parameter */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <Sliders className="w-4 h-4" />
            <span>Alpha (Distance Weight)</span>
          </label>
          <input
            type="number"
            value={params.alpha}
            onChange={(e) => handleChange('alpha', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0.1"
            max="100"
            step="0.1"
          />
          <p className="text-xs text-gray-500 mt-1">
            Higher values prioritize shorter distances
          </p>
        </div>

        {/* Beta Parameter */}
        <div>
          <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
            <BarChart3 className="w-4 h-4" />
            <span>Beta (Load Balance Weight)</span>
          </label>
          <input
            type="number"
            value={params.beta}
            onChange={(e) => handleChange('beta', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0.1"
            max="100"
            step="0.1"
          />
          <p className="text-xs text-gray-500 mt-1">
            Higher values enforce more even load distribution
          </p>
        </div>

        {/* Validation Error */}
        {validationError && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-sm text-red-800">{validationError}</p>
          </div>
        )}

        {/* Parameter Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-medium text-blue-900 mb-2">💡 Optimization Tips</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• <strong>Alpha:</strong> Controls distance optimization</li>
            <li>• <strong>Beta:</strong> Controls load balancing</li>
            <li>• Higher Alpha = prioritize shorter distances</li>
            <li>• Higher Beta = more even sensor distribution</li>
          </ul>
        </div>

        {/* Optimize Button */}
        <button
          onClick={onOptimize}
          disabled={loading || !!validationError}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            loading || validationError
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-lg transform hover:scale-105'
          }`}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Optimizing...</span>
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              <span>Optimize Network</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
