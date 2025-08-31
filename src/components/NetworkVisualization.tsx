import React from 'react';
import Image from 'next/image';
import { OptimizationResult } from '@/types';
import { Network, Download, ZoomIn } from 'lucide-react';

interface NetworkVisualizationProps {
  result: OptimizationResult;
}

export const NetworkVisualization: React.FC<NetworkVisualizationProps> = ({ result }) => {
  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${result.plot}`;
    link.download = 'iot-network-topology.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Network className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-semibold text-gray-900">Network Topology</h2>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={downloadImage}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm">Download</span>
          </button>
        </div>
      </div>

      <div className="relative bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="relative group">
          <Image
            src={`data:image/png;base64,${result.plot}`}
            alt="IoT Network Topology Visualization"
            width={800}
            height={600}
            className="w-full h-auto rounded-lg shadow-sm"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-200 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100">
            <ZoomIn className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
          <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          <div>
            <div className="text-sm font-medium text-blue-900">Sensors</div>
            <div className="text-xs text-blue-700">{result.sensor_positions.length} nodes</div>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <div>
            <div className="text-sm font-medium text-red-900">Gateways</div>
            <div className="text-xs text-red-700">{result.gateways.length} nodes</div>
          </div>
        </div>
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-4 h-4 bg-black rounded-full"></div>
          <div>
            <div className="text-sm font-medium text-gray-900">Master Node</div>
            <div className="text-xs text-gray-700">Cloud/Server</div>
          </div>
        </div>
      </div>

      {/* Communication Pattern */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-900 mb-2">Communication Pattern</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-0.5 bg-gray-400 border-dashed border"></div>
            <span>Sensor to Gateway connections (optimized distances)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-1 bg-green-500"></div>
            <span>Gateway to Master Node connections</span>
          </div>
        </div>
      </div>
    </div>
  );
};
