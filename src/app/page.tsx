'use client';

import { useState } from 'react';
import { NetworkVisualization } from '@/components/NetworkVisualization';
import { ParameterControls } from '@/components/ParameterControls';
import { ResultsDisplay } from '@/components/ResultsDisplay';
import { Header } from '@/components/Header';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { MapComponent } from '@/components/MapComponent';
import { FormComponent } from '@/components/FormComponent';
import NetworkVisualizerComponent, { NetworkVisualizer } from '@/components/NetworkVisualizer';
import { OptimizationParams, OptimizationResult, MapVisualizationData, PolygonField } from '@/types';
import { Map, BarChart3 } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'optimization' | 'map'>('optimization');
  
  // Optimization state
  const [params, setParams] = useState<OptimizationParams>({
    field_size: 80000,
    n_sensors: 10,
    k_gateways: 2,
    alpha: 1.0,
    beta: 10.0,
  });

  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Map state
  const [mapVisualizationData, setMapVisualizationData] = useState<MapVisualizationData>({
    nodes: [],
    connections: [],
    field: null,
  });
  const [showConnections, setShowConnections] = useState(true);
  const [currentField, setCurrentField] = useState<PolygonField | null>(null);

  const handleOptimize = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:8000/api/optimize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Optimization failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Map handlers
  const handleFieldCreate = (field: PolygonField) => {
    setCurrentField(field);
    setMapVisualizationData(prev => ({ ...prev, field }));
  };

  const handleGenerateNodes = (sensorCount: number, gatewayCount: number) => {
    if (currentField) {
      const networkData = NetworkVisualizer.generateNetwork(currentField, sensorCount, gatewayCount);
      setMapVisualizationData(networkData);
    }
  };

  const handleToggleConnections = (show: boolean) => {
    setShowConnections(show);
  };

  const handleClearField = () => {
    setCurrentField(null);
    setMapVisualizationData({
      nodes: [],
      connections: [],
      field: null,
    });
  };

  const handleFieldChange = (field: PolygonField | null) => {
    setCurrentField(field);
    setMapVisualizationData(prev => ({ ...prev, field }));
  };

  const handleNodeClick = (nodeId: string) => {
    console.log('Node clicked:', nodeId);
    // You can add more functionality here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-white rounded-lg p-1 shadow-sm mt-8 mb-8">
          <button
            onClick={() => setActiveTab('optimization')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'optimization'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Algorithm Optimization</span>
          </button>
          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
              activeTab === 'map'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <Map className="w-4 h-4" />
            <span>Interactive Map</span>
          </button>
        </div>

        {/* Optimization Tab */}
        {activeTab === 'optimization' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Parameter Controls */}
            <div className="lg:col-span-1">
              <ParameterControls
                params={params}
                onParamsChange={setParams}
                onOptimize={handleOptimize}
                loading={loading}
              />
            </div>

            {/* Results and Visualization */}
            <div className="lg:col-span-2 space-y-8">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-center">
                    <div className="text-red-800">
                      <h3 className="font-medium">Error</h3>
                      <p className="text-sm">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex items-center justify-center py-12">
                  <LoadingSpinner />
                </div>
              )}

              {result && !loading && (
                <>
                  <ResultsDisplay result={result} />
                  <NetworkVisualization result={result} />
                </>
              )}

              {!result && !loading && !error && (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center">
                  <div className="text-6xl mb-4">🌐</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Ready to Optimize
                  </h3>
                  <p className="text-gray-600">
                    Configure your parameters and click &quot;Optimize Network&quot; to get started
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Map Tab */}
        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Form Controls */}
            <div className="lg:col-span-1">
              <FormComponent
                onFieldCreate={handleFieldCreate}
                onGenerateNodes={handleGenerateNodes}
                onToggleConnections={handleToggleConnections}
                onClearField={handleClearField}
                showConnections={showConnections}
                isFieldCreated={!!currentField}
              />
            </div>

            {/* Map */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Map className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-semibold text-gray-900">Interactive IoT Network Map</h2>
                </div>
                
                <MapComponent
                  visualizationData={mapVisualizationData}
                  onFieldChange={handleFieldChange}
                  showConnections={showConnections}
                  onNodeClick={handleNodeClick}
                />
                
                {/* Map Legend */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span>Sensors ({mapVisualizationData.nodes.filter(n => n.type === 'sensor').length})</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Gateways ({mapVisualizationData.nodes.filter(n => n.type === 'gateway').length})</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-3 h-3 bg-black rounded-full"></div>
                    <span>Master Node ({mapVisualizationData.nodes.filter(n => n.type === 'master').length})</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-4 h-0.5 bg-gray-400 border-dashed"></div>
                    <span>Connections ({mapVisualizationData.connections.length})</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Hidden Network Visualizer Component */}
        <NetworkVisualizerComponent
          field={currentField}
          sensorCount={params.n_sensors}
          gatewayCount={params.k_gateways}
          onVisualizationUpdate={setMapVisualizationData}
        />
      </div>
    </div>
  );
}
