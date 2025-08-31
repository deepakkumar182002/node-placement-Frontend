'use client';

import React, { useState } from 'react';
import { Coordinate, PolygonField } from '@/types';
import { MapPin, Square, Trash2, Plus, Eye, EyeOff } from 'lucide-react';

interface FormComponentProps {
  onFieldCreate: (field: PolygonField) => void;
  onGenerateNodes: (sensorCount: number, gatewayCount: number) => void;
  onToggleConnections: (show: boolean) => void;
  onClearField: () => void;
  showConnections: boolean;
  isFieldCreated: boolean;
}

export const FormComponent: React.FC<FormComponentProps> = ({
  onFieldCreate,
  onGenerateNodes,
  onToggleConnections,
  onClearField,
  showConnections,
  isFieldCreated,
}) => {
  const [coordinates, setCoordinates] = useState<Coordinate[]>([
    { lat: 0, lng: 0 },
    { lat: 0, lng: 0 },
    { lat: 0, lng: 0 },
    { lat: 0, lng: 0 },
  ]);
  const [fieldName, setFieldName] = useState('');
  const [sensorCount, setSensorCount] = useState(10);
  const [gatewayCount, setGatewayCount] = useState(2);

  // Predefined regions in India for quick selection
  const predefinedRegions = {
    mumbai: {
      name: 'Mumbai Region',
      coordinates: [
        { lat: 19.2, lng: 72.7 },
        { lat: 19.2, lng: 73.1 },
        { lat: 18.8, lng: 73.1 },
        { lat: 18.8, lng: 72.7 },
      ],
    },
    delhi: {
      name: 'Delhi Region',
      coordinates: [
        { lat: 28.8, lng: 76.9 },
        { lat: 28.8, lng: 77.3 },
        { lat: 28.4, lng: 77.3 },
        { lat: 28.4, lng: 76.9 },
      ],
    },
    bangalore: {
      name: 'Bangalore Region',
      coordinates: [
        { lat: 13.1, lng: 77.4 },
        { lat: 13.1, lng: 77.8 },
        { lat: 12.7, lng: 77.8 },
        { lat: 12.7, lng: 77.4 },
      ],
    },
    chennai: {
      name: 'Chennai Region',
      coordinates: [
        { lat: 13.2, lng: 80.1 },
        { lat: 13.2, lng: 80.5 },
        { lat: 12.8, lng: 80.5 },
        { lat: 12.8, lng: 80.1 },
      ],
    },
  };

  const handleCoordinateChange = (index: number, field: 'lat' | 'lng', value: string) => {
    const newCoordinates = [...coordinates];
    newCoordinates[index] = {
      ...newCoordinates[index],
      [field]: parseFloat(value) || 0,
    };
    setCoordinates(newCoordinates);
  };

  const handleCreateField = () => {
    if (!fieldName.trim()) {
      alert('Please enter a field name');
      return;
    }

    // Validate coordinates
    const validCoordinates = coordinates.every(
      coord => coord.lat !== 0 && coord.lng !== 0 && 
               coord.lat >= -90 && coord.lat <= 90 && 
               coord.lng >= -180 && coord.lng <= 180
    );

    if (!validCoordinates) {
      alert('Please enter valid coordinates (lat: -90 to 90, lng: -180 to 180)');
      return;
    }

    const field: PolygonField = {
      coordinates,
      name: fieldName,
    };

    onFieldCreate(field);
  };

  const handleGenerateNodes = () => {
    if (!isFieldCreated) {
      alert('Please create a field first');
      return;
    }

    if (sensorCount < 1 || gatewayCount < 1) {
      alert('Please enter valid sensor and gateway counts');
      return;
    }

    if (gatewayCount > sensorCount) {
      alert('Gateway count cannot exceed sensor count');
      return;
    }

    onGenerateNodes(sensorCount, gatewayCount);
  };

  const loadPredefinedRegion = (regionKey: keyof typeof predefinedRegions) => {
    const region = predefinedRegions[regionKey];
    setCoordinates(region.coordinates);
    setFieldName(region.name);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Square className="w-6 h-6 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900">Field Configuration</h2>
      </div>

      {/* Quick Region Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quick Select (India Regions)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(predefinedRegions).map(([key, region]) => (
            <button
              key={key}
              onClick={() => loadPredefinedRegion(key as keyof typeof predefinedRegions)}
              className="px-3 py-2 text-sm bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors"
            >
              {region.name}
            </button>
          ))}
        </div>
      </div>

      {/* Field Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Field Name
        </label>
        <input
          type="text"
          value={fieldName}
          onChange={(e) => setFieldName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter field name"
        />
      </div>

      {/* Coordinates Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Field Coordinates (4 corners)
        </label>
        <div className="space-y-3">
          {coordinates.map((coord, index) => (
            <div key={index} className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Corner {index + 1} - Latitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={coord.lat}
                  onChange={(e) => handleCoordinateChange(index, 'lat', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Latitude"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Corner {index + 1} - Longitude
                </label>
                <input
                  type="number"
                  step="0.0001"
                  value={coord.lng}
                  onChange={(e) => handleCoordinateChange(index, 'lng', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Longitude"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Field Button */}
      <button
        onClick={handleCreateField}
        className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
      >
        <MapPin className="w-5 h-5" />
        <span>Create Field</span>
      </button>

      {/* Node Generation Section */}
      <div className="border-t pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Network Nodes</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sensors
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={sensorCount}
              onChange={(e) => setSensorCount(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Gateways
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={gatewayCount}
              onChange={(e) => setGatewayCount(parseInt(e.target.value) || 1)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <button
          onClick={handleGenerateNodes}
          disabled={!isFieldCreated}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-colors ${
            isFieldCreated
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Plus className="w-5 h-5" />
          <span>Generate Nodes</span>
        </button>
      </div>

      {/* Controls Section */}
      <div className="border-t pt-6 space-y-3">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Map Controls</h3>
        
        <button
          onClick={() => onToggleConnections(!showConnections)}
          className={`w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
            showConnections
              ? 'bg-purple-600 text-white hover:bg-purple-700'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {showConnections ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{showConnections ? 'Hide' : 'Show'} Connections</span>
        </button>

        <button
          onClick={onClearField}
          className="w-full flex items-center justify-center space-x-2 py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear All</span>
        </button>
      </div>
    </div>
  );
};
