'use client';

import React from 'react';
import { MapVisualizationData, MapNode, NetworkConnection, Coordinate, PolygonField } from '@/types';

interface NetworkVisualizerProps {
  field: PolygonField | null;
  sensorCount: number;
  gatewayCount: number;
  onVisualizationUpdate: (data: MapVisualizationData) => void;
}

export class NetworkVisualizer {
  /**
   * Generates random points inside a polygon using ray casting algorithm
   */
  static generatePointsInPolygon(
    polygon: Coordinate[],
    count: number,
    nodeType: 'sensor' | 'gateway' = 'sensor'
  ): Coordinate[] {
    const points: Coordinate[] = [];
    
    // Get bounding box of polygon
    const lats = polygon.map(p => p.lat);
    const lngs = polygon.map(p => p.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    
    let attempts = 0;
    const maxAttempts = count * 100; // Prevent infinite loops
    
    while (points.length < count && attempts < maxAttempts) {
      attempts++;
      
      // Generate random point in bounding box
      const lat = minLat + Math.random() * (maxLat - minLat);
      const lng = minLng + Math.random() * (maxLng - minLng);
      const point = { lat, lng };
      
      // Check if point is inside polygon using ray casting
      if (this.isPointInPolygon(point, polygon)) {
        points.push(point);
      }
    }
    
    // If we couldn't generate enough points inside, fill with points on polygon edges
    while (points.length < count) {
      const edgeIndex = Math.floor(Math.random() * polygon.length);
      const nextIndex = (edgeIndex + 1) % polygon.length;
      const t = Math.random();
      
      const lat = polygon[edgeIndex].lat + t * (polygon[nextIndex].lat - polygon[edgeIndex].lat);
      const lng = polygon[edgeIndex].lng + t * (polygon[nextIndex].lng - polygon[edgeIndex].lng);
      
      points.push({ lat, lng });
    }
    
    return points;
  }
  
  /**
   * Ray casting algorithm to determine if a point is inside a polygon
   */
  static isPointInPolygon(point: Coordinate, polygon: Coordinate[]): boolean {
    let inside = false;
    
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      if (
        polygon[i].lat > point.lat !== polygon[j].lat > point.lat &&
        point.lng <
          ((polygon[j].lng - polygon[i].lng) * (point.lat - polygon[i].lat)) /
            (polygon[j].lat - polygon[i].lat) +
            polygon[i].lng
      ) {
        inside = !inside;
      }
    }
    
    return inside;
  }
  
  /**
   * Calculate distance between two coordinates (Haversine formula)
   */
  static calculateDistance(coord1: Coordinate, coord2: Coordinate): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(coord2.lat - coord1.lat);
    const dLng = this.toRadians(coord2.lng - coord1.lng);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(coord1.lat)) *
        Math.cos(this.toRadians(coord2.lat)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
  
  static toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
  
  /**
   * Generate network nodes and connections
   */
  static generateNetwork(
    field: PolygonField,
    sensorCount: number,
    gatewayCount: number
  ): MapVisualizationData {
    // Generate sensor positions
    const sensorPositions = this.generatePointsInPolygon(field.coordinates, sensorCount, 'sensor');
    
    // Generate gateway positions (more spread out)
    const gatewayPositions = this.generatePointsInPolygon(field.coordinates, gatewayCount, 'gateway');
    
    // Calculate polygon center for master node
    const centerLat = field.coordinates.reduce((sum, coord) => sum + coord.lat, 0) / field.coordinates.length;
    const centerLng = field.coordinates.reduce((sum, coord) => sum + coord.lng, 0) / field.coordinates.length;
    const masterPosition = { lat: centerLat, lng: centerLng };
    
    // Create sensor nodes
    const sensorNodes: MapNode[] = sensorPositions.map((pos, index) => ({
      id: `sensor-${index + 1}`,
      type: 'sensor',
      position: pos,
      details: {
        name: `Sensor ${index + 1}`,
        status: 'active',
        signalStrength: Math.floor(Math.random() * 30) + 70, // 70-100%
      },
    }));
    
    // Create gateway nodes
    const gatewayNodes: MapNode[] = gatewayPositions.map((pos, index) => ({
      id: `gateway-${index + 1}`,
      type: 'gateway',
      position: pos,
      details: {
        name: `Gateway ${index + 1}`,
        status: 'active',
        load: 0, // Will be calculated
        connectedTo: [],
      },
    }));
    
    // Create master node
    const masterNode: MapNode = {
      id: 'master-1',
      type: 'master',
      position: masterPosition,
      details: {
        name: 'Master Node',
        status: 'active',
        connectedTo: gatewayNodes.map(g => g.id),
      },
    };
    
    // Assign sensors to nearest gateways and create connections
    const connections: NetworkConnection[] = [];
    const gatewayLoads: { [key: string]: number } = {};
    
    // Initialize gateway loads
    gatewayNodes.forEach(gateway => {
      gatewayLoads[gateway.id] = 0;
    });
    
    // Connect each sensor to its nearest gateway
    sensorNodes.forEach(sensor => {
      let nearestGateway = gatewayNodes[0];
      let minDistance = this.calculateDistance(sensor.position, nearestGateway.position);
      
      gatewayNodes.forEach(gateway => {
        const distance = this.calculateDistance(sensor.position, gateway.position);
        if (distance < minDistance) {
          minDistance = distance;
          nearestGateway = gateway;
        }
      });
      
      // Create connection
      connections.push({
        from: sensor.id,
        to: nearestGateway.id,
        type: 'sensor-gateway',
        strength: Math.max(0, 100 - Math.floor(minDistance * 10)), // Signal strength based on distance
      });
      
      // Update gateway load and connections
      gatewayLoads[nearestGateway.id]++;
      sensor.details.connectedTo = [nearestGateway.id];
    });
    
    // Connect gateways to master node
    gatewayNodes.forEach(gateway => {
      connections.push({
        from: gateway.id,
        to: masterNode.id,
        type: 'gateway-master',
        strength: 95, // High strength for gateway-master connections
      });
      
      // Update gateway details
      gateway.details.load = gatewayLoads[gateway.id];
      gateway.details.connectedTo = [masterNode.id];
    });
    
    const allNodes = [...sensorNodes, ...gatewayNodes, masterNode];
    
    return {
      nodes: allNodes,
      connections,
      field,
    };
  }
}

// React component wrapper
const NetworkVisualizerComponent: React.FC<NetworkVisualizerProps> = ({
  field,
  sensorCount,
  gatewayCount,
  onVisualizationUpdate,
}) => {
  React.useEffect(() => {
    if (field) {
      const networkData = NetworkVisualizer.generateNetwork(field, sensorCount, gatewayCount);
      onVisualizationUpdate(networkData);
    }
  }, [field, sensorCount, gatewayCount, onVisualizationUpdate]);
  
  return null; // This component doesn't render anything visible
};

export default NetworkVisualizerComponent;
