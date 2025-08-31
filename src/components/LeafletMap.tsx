'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { PolygonField, MapVisualizationData } from '@/types';

// Fix for default marker icons in Leaflet
const fixLeafletDefaultIcon = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
};

interface LeafletMapProps {
  visualizationData: MapVisualizationData;
  onFieldChange: (field: PolygonField | null) => void;
  showConnections: boolean;
  onNodeClick?: (nodeId: string) => void;
}

const LeafletMap: React.FC<LeafletMapProps> = ({ 
  visualizationData, 
  onFieldChange, 
  showConnections, 
  onNodeClick 
}) => {
  const mapRef = useRef<L.Map | null>(null);
  const polygonLayerRef = useRef<L.Polygon | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const connectionsRef = useRef<L.LayerGroup | null>(null);

  // Clear the current field
  const clearField = () => {
    onFieldChange(null);
  };

  useEffect(() => {
    fixLeafletDefaultIcon();
    
    if (mapRef.current) return;

    // Initialize map centered on India
    const map = L.map('map').setView([20.5937, 78.9629], 5);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Handle map clicks to create polygon points
    map.on('click', (e) => {
      // For now, we'll just log the click
      console.log('Map clicked at:', e.latlng.lat, e.latlng.lng);
    });

    mapRef.current = map;
    markersRef.current = L.layerGroup().addTo(map);
    connectionsRef.current = L.layerGroup().addTo(map);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Update polygon based on field data
  useEffect(() => {
    if (!mapRef.current) return;

    if (polygonLayerRef.current) {
      mapRef.current.removeLayer(polygonLayerRef.current);
    }

    if (visualizationData.field && visualizationData.field.coordinates.length > 0) {
      // Convert Coordinate objects to [lat, lng] tuples for Leaflet
      const leafletCoords = visualizationData.field.coordinates.map(coord => [coord.lat, coord.lng] as [number, number]);
      
      polygonLayerRef.current = L.polygon(leafletCoords, {
        color: 'blue',
        fillColor: 'lightblue',
        fillOpacity: 0.3,
        weight: 2
      }).addTo(mapRef.current);

      // Fit map to polygon bounds
      if (visualizationData.field.coordinates.length >= 3) {
        mapRef.current.fitBounds(polygonLayerRef.current.getBounds());
      }
    }
  }, [visualizationData.field]);

  // Update markers based on nodes data
  useEffect(() => {
    if (!markersRef.current) return;

    markersRef.current.clearLayers();

    visualizationData.nodes.forEach(node => {
      let color = 'blue';
      let icon = '📍';
      
      if (node.type === 'sensor') {
        color = 'green';
        icon = '🔍';
      } else if (node.type === 'gateway') {
        color = 'orange';
        icon = '📡';
      } else if (node.type === 'master') {
        color = 'red';
        icon = '🏢';
      }

      const customIcon = L.divIcon({
        html: `<div style="color: ${color}; font-size: 20px;">${icon}</div>`,
        className: 'custom-marker',
        iconSize: [25, 25],
        iconAnchor: [12, 25]
      });

      const marker = L.marker([node.position.lat, node.position.lng], { icon: customIcon })
        .bindPopup(`
          <strong>${node.type.toUpperCase()}</strong><br/>
          ID: ${node.id}<br/>
          Name: ${node.details.name}<br/>
          Status: ${node.details.status}<br/>
          Lat: ${node.position.lat.toFixed(6)}<br/>
          Lng: ${node.position.lng.toFixed(6)}
        `);

      if (onNodeClick) {
        marker.on('click', () => onNodeClick(node.id));
      }

      markersRef.current!.addLayer(marker);
    });
  }, [visualizationData.nodes, onNodeClick]);

  // Update connections
  useEffect(() => {
    if (!connectionsRef.current || !showConnections) return;

    connectionsRef.current.clearLayers();

    visualizationData.connections.forEach(connection => {
      const fromNode = visualizationData.nodes.find(n => n.id === connection.from);
      const toNode = visualizationData.nodes.find(n => n.id === connection.to);

      if (fromNode && toNode) {
        let color = 'gray';
        let weight = 1;

        if (connection.type === 'sensor-gateway') {
          color = 'green';
          weight = 2;
        } else if (connection.type === 'gateway-master') {
          color = 'orange';
          weight = 3;
        }

        const line = L.polyline(
          [[fromNode.position.lat, fromNode.position.lng], [toNode.position.lat, toNode.position.lng]],
          { color, weight, opacity: 0.7 }
        ).bindPopup(`
          <strong>${connection.type.toUpperCase()}</strong><br/>
          From: ${fromNode.id} (${fromNode.type})<br/>
          To: ${toNode.id} (${toNode.type})<br/>
          Strength: ${connection.strength.toFixed(2)}
        `);

        connectionsRef.current!.addLayer(line);
      }
    });
  }, [visualizationData.connections, visualizationData.nodes, showConnections]);

  return (
    <div className="relative">
      {visualizationData.field && (
        <div className="absolute top-4 right-4 z-[1000]">
          <button
            onClick={clearField}
            className="bg-red-500 text-white px-3 py-1 rounded shadow-md hover:bg-red-600"
          >
            Clear Field
          </button>
        </div>
      )}
      <div id="map" style={{ width: '100%', height: '500px' }} />
    </div>
  );
};

export default LeafletMap;
