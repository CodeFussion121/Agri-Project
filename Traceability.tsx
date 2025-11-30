import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FarmIcon, TruckIcon } from '@/components/icons/AgriIcons';
import { Search, TreeDeciduous, Sprout, Building, Factory, Shield, Package, Ship, CheckCircle } from 'lucide-react';

// Traceability tree node types
interface TreeNode {
  id: string;
  type: 'farm' | 'collection' | 'processing' | 'qa' | 'exporter' | 'customs' | 'importer';
  name: string;
  location: string;
  date: string;
  status: 'completed' | 'current' | 'pending';
  details?: Record<string, string>;
}

const nodeConfig: Record<TreeNode['type'], { icon: React.FC<{ className?: string }>; color: string; label: string }> = {
  farm: { icon: Sprout, color: 'bg-green-500', label: 'Farm Origin' },
  collection: { icon: Building, color: 'bg-amber-500', label: 'Collection Center' },
  processing: { icon: Factory, color: 'bg-orange-500', label: 'Processing Mill' },
  qa: { icon: Shield, color: 'bg-blue-500', label: 'QA Agency' },
  exporter: { icon: Package, color: 'bg-purple-500', label: 'Exporter' },
  customs: { icon: Building, color: 'bg-indigo-500', label: 'Customs' },
  importer: { icon: Ship, color: 'bg-teal-500', label: 'Importer' },
};

const Traceability = () => {
  const { batches } = useData();
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const selectedBatch = batches.find(b => b.id === selectedBatchId);

  // Generate mock traceability tree for selected batch
  const generateTree = (): TreeNode[] | null => {
    if (!selectedBatch) return null;

    return [
      {
        id: '1',
        type: 'farm',
        name: 'Green Valley Farm',
        location: selectedBatch.farmLocation,
        date: selectedBatch.harvestDate,
        status: 'completed',
        details: {
          'Harvest Date': selectedBatch.harvestDate,
          'Initial Weight': `${selectedBatch.weight} kg`,
          'Farmer ID': 'FRM-2024-0156',
        },
      },
      {
        id: '2',
        type: 'collection',
        name: 'Regional Collection Hub',
        location: selectedBatch.farmLocation.split(',')[0] + ' Hub',
        date: new Date(new Date(selectedBatch.harvestDate).getTime() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'completed',
        details: {
          'Received': `${selectedBatch.weight} kg`,
          'Quality Check': 'Passed',
          'Storage Temp': '18°C',
        },
      },
      {
        id: '3',
        type: 'processing',
        name: 'AgriProcess Mill',
        location: 'Processing Zone, ' + selectedBatch.farmLocation.split(',')[1]?.trim(),
        date: new Date(new Date(selectedBatch.harvestDate).getTime() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'completed',
        details: {
          'Processing Type': 'Cleaning & Grading',
          'Output Weight': `${Math.round(selectedBatch.weight * 0.95)} kg`,
          'Grade': selectedBatch.grade,
        },
      },
      {
        id: '4',
        type: 'qa',
        name: selectedBatch.inspectionData?.inspectorName || 'QA Agency',
        location: 'Quality Testing Lab',
        date: selectedBatch.inspectionData?.inspectedAt?.split('T')[0] || selectedBatch.submittedAt.split('T')[0],
        status: selectedBatch.inspectionData ? 'completed' : selectedBatch.status === 'inspection' ? 'current' : 'pending',
        details: selectedBatch.inspectionData ? {
          'Moisture': `${selectedBatch.inspectionData.moistureLevel}%`,
          'Quality Score': `${selectedBatch.inspectionData.visualQualityScore}/100`,
          'Status': selectedBatch.inspectionData.status.toUpperCase(),
        } : undefined,
      },
      {
        id: '5',
        type: 'exporter',
        name: selectedBatch.exporterName,
        location: 'Export Facility',
        date: selectedBatch.vcData?.certificationDate?.split('T')[0] || 'Pending',
        status: selectedBatch.vcData ? 'completed' : 'pending',
        details: selectedBatch.vcData ? {
          'Certificate ID': selectedBatch.vcData.qrCode,
          'Export Weight': `${selectedBatch.weight} kg`,
        } : undefined,
      },
      {
        id: '6',
        type: 'customs',
        name: 'Customs Authority',
        location: 'Export Port',
        date: 'Pending',
        status: 'pending',
      },
      {
        id: '7',
        type: 'importer',
        name: 'Destination Importer',
        location: 'Import Country',
        date: 'Pending',
        status: 'pending',
      },
    ];
  };

  const tree = generateTree();

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-secondary/20 to-background">
        <div className="container px-4 py-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4">
              <TreeDeciduous className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Product Traceability</h1>
            <p className="text-muted-foreground">
              Visualize the complete journey of agricultural products from farm to final destination.
            </p>
          </div>

          {/* Search / Select */}
          <Card variant="elevated" className="max-w-2xl mx-auto mb-8">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select a batch to trace" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.productName} - {batch.batchId}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Traceability Tree */}
          {selectedBatch && tree && (
            <Card variant="agri" className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FarmIcon className="h-5 w-5 text-primary" />
                  Traceability Tree: {selectedBatch.productName}
                </CardTitle>
                <CardDescription>
                  Batch ID: {selectedBatch.batchId} • Origin: {selectedBatch.farmLocation}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Tree Visualization */}
                <div className="relative">
                  {/* Central Line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />

                  {/* Nodes */}
                  <div className="space-y-8">
                    {tree.map((node, index) => {
                      const config = nodeConfig[node.type];
                      const Icon = config.icon;
                      const isLeft = index % 2 === 0;

                      return (
                        <div
                          key={node.id}
                          className={`relative flex items-start gap-4 ${
                            index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                          }`}
                        >
                          {/* Timeline Node */}
                          <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 z-10">
                            <div
                              className={`w-4 h-4 rounded-full border-4 border-background ${
                                node.status === 'completed'
                                  ? config.color
                                  : node.status === 'current'
                                  ? 'bg-warning animate-pulse'
                                  : 'bg-muted'
                              }`}
                            />
                          </div>

                          {/* Content Card */}
                          <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                            <div
                              className={`p-4 rounded-xl border ${
                                node.status === 'completed'
                                  ? 'bg-card border-primary/20'
                                  : node.status === 'current'
                                  ? 'bg-warning/10 border-warning/30'
                                  : 'bg-muted/50 border-muted'
                              }`}
                            >
                              <div className={`flex items-center gap-3 mb-2 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
                                <div className={`w-10 h-10 rounded-lg ${config.color} text-white flex items-center justify-center`}>
                                  <Icon className="h-5 w-5" />
                                </div>
                                <div className={isLeft ? 'md:text-right' : ''}>
                                  <p className="font-semibold">{config.label}</p>
                                  <p className="text-sm text-muted-foreground">{node.name}</p>
                                </div>
                              </div>

                              <div className={`text-sm space-y-1 ${isLeft ? 'md:text-right' : ''}`}>
                                <p className="text-muted-foreground">{node.location}</p>
                                <p className="text-muted-foreground">{node.date}</p>
                              </div>

                              {node.details && (
                                <div className="mt-3 pt-3 border-t">
                                  <div className="grid grid-cols-2 gap-2 text-xs">
                                    {Object.entries(node.details).map(([key, value]) => (
                                      <div key={key}>
                                        <span className="text-muted-foreground">{key}:</span>
                                        <span className="ml-1 font-medium">{value}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {node.status === 'completed' && (
                                <Badge variant="certified" className="mt-3">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Completed
                                </Badge>
                              )}
                              {node.status === 'current' && (
                                <Badge variant="pending" className="mt-3">
                                  In Progress
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Spacer for alternating layout */}
                          <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                        </div>
                      );
                    })}
                  </div>

                  {/* Tree Root Decoration */}
                  <div className="absolute -bottom-4 left-8 md:left-1/2 md:-translate-x-1/2">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                      <Sprout className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="mt-12 pt-8 border-t">
                  <h4 className="font-medium mb-4 text-center">Supply Chain Legend</h4>
                  <div className="flex flex-wrap justify-center gap-4">
                    {Object.entries(nodeConfig).map(([type, config]) => {
                      const Icon = config.icon;
                      return (
                        <div key={type} className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded ${config.color} text-white flex items-center justify-center`}>
                            <Icon className="h-3 w-3" />
                          </div>
                          <span className="text-sm">{config.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {!selectedBatch && (
            <Card variant="bordered" className="max-w-2xl mx-auto">
              <CardContent className="py-16 text-center">
                <TreeDeciduous className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Select a batch to view its traceability tree</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Traceability;
