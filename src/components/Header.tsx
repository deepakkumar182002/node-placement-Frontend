import React from 'react';

export const Header: React.FC = () => {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6">
        <span className="text-2xl text-white">🌐</span>
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        IoT Node Placement Simulator
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Optimizing Gateway-Based IoT Node Placement in Harsh Environments using{' '}
        <span className="font-semibold text-blue-600">Differential Evolution</span>
      </p>
      <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Next.js Frontend</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
          <span>Python FastAPI Backend</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
          <span>Differential Evolution</span>
        </div>
      </div>
    </div>
  );
};
