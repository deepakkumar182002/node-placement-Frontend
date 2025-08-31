export interface OptimizationParams {
  field_size: number;
  n_sensors: number;
  k_gateways: number;
  alpha: number;
  beta: number;
}

export interface OptimizationResult {
  fitness: number;
  gateways: number[][];
  load_distribution: number[];
  plot: string;
  convergence_info: {
    iterations: number;
    function_evaluations: number;
    success: boolean;
    message: string;
  };
  sensor_positions: number[][];
  master_node: number[];
}

// Map-related types
export interface Coordinate {
  lat: number;
  lng: number;
}

export interface PolygonField {
  coordinates: Coordinate[];
  name?: string;
}

export interface MapNode {
  id: string;
  type: 'sensor' | 'gateway' | 'master';
  position: Coordinate;
  details: {
    name: string;
    status: 'active' | 'inactive';
    signalStrength?: number;
    load?: number;
    connectedTo?: string[];
  };
}

export interface NetworkConnection {
  from: string;
  to: string;
  type: 'sensor-gateway' | 'gateway-master';
  strength: number;
}

export interface MapVisualizationData {
  nodes: MapNode[];
  connections: NetworkConnection[];
  field: PolygonField | null;
}
