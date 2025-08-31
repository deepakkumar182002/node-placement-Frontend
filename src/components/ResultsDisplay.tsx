import React from 'react';
import { OptimizationResult } from '@/types';
import { CheckCircle, XCircle, Target, MapPin, BarChart3, Activity } from 'lucide-react';

interface ResultsDisplayProps {
  result: OptimizationResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const totalSensors = result.sensor_positions.length;
  const averageLoad = totalSensors / result.gateways.length;
  const loadVariance = result.load_distribution.reduce((acc, load) => {
    return acc + Math.pow(load - averageLoad, 2);
  }, 0) / result.gateways.length;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-2 mb-6">
        <Target className="w-6 h-6 text-green-600" />
        <h2 className="text-xl font-semibold text-gray-900">Optimization Results</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Fitness Score */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Fitness Score</span>
            </div>
          </div>
          <div className="text-2xl font-bold text-blue-900">{result.fitness}</div>
          <p className="text-xs text-blue-700 mt-1">Lower is better</p>
        </div>

        {/* Convergence Status */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              {result.convergence_info.success ? (
                <CheckCircle className="w-5 h-5 text-green-600" />
              ) : (
                <XCircle className="w-5 h-5 text-red-600" />
              )}
              <span className="text-sm font-medium text-green-800">Convergence</span>
            </div>
          </div>
          <div className="text-lg font-bold text-green-900">
            {result.convergence_info.success ? 'Success' : 'Failed'}
          </div>
          <p className="text-xs text-green-700 mt-1">
            {result.convergence_info.iterations} iterations
          </p>
        </div>

        {/* Function Evaluations */}
        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-800">Evaluations</span>
            </div>
          </div>
          <div className="text-xl font-bold text-purple-900">
            {result.convergence_info.function_evaluations.toLocaleString()}
          </div>
          <p className="text-xs text-purple-700 mt-1">Function calls</p>
        </div>
      </div>

      {/* Gateway Coordinates */}
      <div className="mt-6">
        <div className="flex items-center space-x-2 mb-4">
          <MapPin className="w-5 h-5 text-red-600" />
          <h3 className="text-lg font-semibold text-gray-900">Gateway Coordinates</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {result.gateways.map((gateway, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">Gateway {index + 1}</span>
                <div className="w-3 h-3 bg-red-500 rounded"></div>
              </div>
              <div className="text-sm text-gray-600">
                <div>X: {gateway[0].toFixed(1)} meters</div>
                <div>Y: {gateway[1].toFixed(1)} meters</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Load Distribution */}
      <div className="mt-6">
        <div className="flex items-center space-x-2 mb-4">
          <BarChart3 className="w-5 h-5 text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-900">Load Distribution</h3>
        </div>
        <div className="space-y-3">
          {result.load_distribution.map((load, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-20 text-sm font-medium text-gray-700">
                Gateway {index + 1}
              </div>
              <div className="flex-1 bg-gray-200 rounded-full h-6 relative">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-6 rounded-full flex items-center justify-center transition-all duration-500"
                  style={{
                    width: `${Math.max((load / totalSensors) * 100, 5)}%`,
                  }}
                >
                  <span className="text-white text-xs font-medium">{load}</span>
                </div>
              </div>
              <div className="w-16 text-sm text-gray-600">
                {((load / totalSensors) * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Load Variance: {loadVariance.toFixed(2)}</span>
            <span>Average Load: {averageLoad.toFixed(1)} sensors/gateway</span>
          </div>
        </div>
      </div>
    </div>
  );
};
