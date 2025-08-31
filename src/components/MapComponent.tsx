'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Coordinate, PolygonField, MapVisualizationData } from '@/types';

// Dynamically import map components to avoid SSR issues
const DynamicMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-gray-500">Loading map...</div>
    </div>
  ),
});

interface MapComponentProps {
  visualizationData: MapVisualizationData;
  onFieldChange: (field: PolygonField | null) => void;
  showConnections: boolean;
  onNodeClick?: (nodeId: string) => void;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  visualizationData,
  onFieldChange,
  showConnections,
  onNodeClick,
}) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-gray-500">Loading map...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <DynamicMap
        visualizationData={visualizationData}
        onFieldChange={onFieldChange}
        showConnections={showConnections}
        onNodeClick={onNodeClick}
      />
    </div>
  );
};
