import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl">🔄</span>
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Optimizing Network Topology
        </h3>
        <p className="text-gray-600 max-w-md">
          Running Differential Evolution algorithm to find optimal gateway placement...
        </p>
        <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span>Evaluating fitness</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse animation-delay-200"></div>
            <span>Evolving solutions</span>
          </div>
        </div>
      </div>
    </div>
  );
};
