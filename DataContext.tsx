import React, { createContext, useContext, useState, useCallback } from 'react';

export interface Batch {
  id: string;
  productName: string;
  batchId: string;
  harvestDate: string;
  farmLocation: string;
  weight: number;
  moisture: number;
  grade: string;
  images: string[];
  labReport?: string;
  exporterId: string;
  exporterName: string;
  status: 'submitted' | 'inspection' | 'certified' | 'verified' | 'revoked';
  submittedAt: string;
  inspectionData?: InspectionData;
  vcData?: VCData;
}

export interface InspectionData {
  id: string;
  batchId: string;
  moistureLevel: number;
  pesticideResidue: number;
  isoValues: {
    iso9001: boolean;
    iso22000: boolean;
    iso14001: boolean;
  };
  visualQualityScore: number;
  status: 'pass' | 'fail';
  inspectorId: string;
  inspectorName: string;
  inspectedAt: string;
  notes?: string;
}

export interface VCData {
  id: string;
  batchId: string;
  productId: string;
  exporterName: string;
  farmDetails: {
    location: string;
    harvestDate: string;
    coordinates?: string;
  };
  inspectionResults: InspectionData;
  qaAgency: string;
  certificationDate: string;
  batchHistory: AuditEntry[];
  qrCode: string;
  status: 'valid' | 'revoked' | 'expired';
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: 'batch_submitted' | 'inspection_started' | 'inspection_completed' | 'vc_issued' | 'vc_verified' | 'vc_revoked';
  actor: string;
  actorRole: string;
  details: string;
  batchId?: string;
}

interface DataContextType {
  batches: Batch[];
  auditLog: AuditEntry[];
  addBatch: (batch: Omit<Batch, 'id' | 'status' | 'submittedAt'>) => void;
  updateBatchStatus: (batchId: string, status: Batch['status']) => void;
  addInspection: (batchId: string, inspection: Omit<InspectionData, 'id'>) => void;
  issueVC: (batchId: string, vcData: Omit<VCData, 'id' | 'qrCode'>) => void;
  revokeVC: (batchId: string, reason: string) => void;
  verifyVC: (qrCode: string) => VCData | null;
  addAuditEntry: (entry: Omit<AuditEntry, 'id' | 'timestamp'>) => void;
  getBatchesByExporter: (exporterId: string) => Batch[];
  getPendingInspections: () => Batch[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Initial mock data
const initialBatches: Batch[] = [
  {
    id: '1',
    productName: 'Basmati Rice',
    batchId: 'BR-2024-001',
    harvestDate: '2024-01-15',
    farmLocation: 'Punjab, India',
    weight: 5000,
    moisture: 12.5,
    grade: 'Premium',
    images: [],
    exporterId: '1',
    exporterName: 'Green Valley Farms',
    status: 'certified',
    submittedAt: '2024-01-20T10:00:00Z',
    inspectionData: {
      id: 'insp-1',
      batchId: '1',
      moistureLevel: 12.3,
      pesticideResidue: 0.02,
      isoValues: { iso9001: true, iso22000: true, iso14001: true },
      visualQualityScore: 95,
      status: 'pass',
      inspectorId: '2',
      inspectorName: 'AgriTest Labs',
      inspectedAt: '2024-01-22T14:00:00Z',
    },
    vcData: {
      id: 'vc-1',
      batchId: '1',
      productId: 'PROD-BR-2024-001',
      exporterName: 'Green Valley Farms',
      farmDetails: {
        location: 'Punjab, India',
        harvestDate: '2024-01-15',
      },
      inspectionResults: {
        id: 'insp-1',
        batchId: '1',
        moistureLevel: 12.3,
        pesticideResidue: 0.02,
        isoValues: { iso9001: true, iso22000: true, iso14001: true },
        visualQualityScore: 95,
        status: 'pass',
        inspectorId: '2',
        inspectorName: 'AgriTest Labs',
        inspectedAt: '2024-01-22T14:00:00Z',
      },
      qaAgency: 'AgriTest Quality Agency',
      certificationDate: '2024-01-23T10:00:00Z',
      batchHistory: [],
      qrCode: 'AGRIQCERT-VC-BR2024001',
      status: 'valid',
    },
  },
  {
    id: '2',
    productName: 'Organic Wheat',
    batchId: 'OW-2024-002',
    harvestDate: '2024-01-18',
    farmLocation: 'Haryana, India',
    weight: 3500,
    moisture: 11.8,
    grade: 'Organic Premium',
    images: [],
    exporterId: '1',
    exporterName: 'Green Valley Farms',
    status: 'inspection',
    submittedAt: '2024-01-25T09:00:00Z',
  },
  {
    id: '3',
    productName: 'Red Lentils',
    batchId: 'RL-2024-003',
    harvestDate: '2024-01-20',
    farmLocation: 'Madhya Pradesh, India',
    weight: 2000,
    moisture: 10.5,
    grade: 'Standard',
    images: [],
    exporterId: '1',
    exporterName: 'Green Valley Farms',
    status: 'submitted',
    submittedAt: '2024-01-28T11:00:00Z',
  },
];

const initialAuditLog: AuditEntry[] = [
  {
    id: 'audit-1',
    timestamp: '2024-01-20T10:00:00Z',
    action: 'batch_submitted',
    actor: 'Green Valley Farms',
    actorRole: 'exporter',
    details: 'Batch BR-2024-001 submitted for inspection',
    batchId: '1',
  },
  {
    id: 'audit-2',
    timestamp: '2024-01-22T14:00:00Z',
    action: 'inspection_completed',
    actor: 'AgriTest Labs',
    actorRole: 'qa',
    details: 'Inspection passed for batch BR-2024-001',
    batchId: '1',
  },
  {
    id: 'audit-3',
    timestamp: '2024-01-23T10:00:00Z',
    action: 'vc_issued',
    actor: 'AgriTest Quality Agency',
    actorRole: 'qa',
    details: 'Verifiable Credential issued for batch BR-2024-001',
    batchId: '1',
  },
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [batches, setBatches] = useState<Batch[]>(initialBatches);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(initialAuditLog);

  const addAuditEntry = useCallback((entry: Omit<AuditEntry, 'id' | 'timestamp'>) => {
    const newEntry: AuditEntry = {
      ...entry,
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    setAuditLog(prev => [newEntry, ...prev]);
  }, []);

  const addBatch = useCallback((batch: Omit<Batch, 'id' | 'status' | 'submittedAt'>) => {
    const newBatch: Batch = {
      ...batch,
      id: `batch-${Date.now()}`,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
    };
    setBatches(prev => [newBatch, ...prev]);
    addAuditEntry({
      action: 'batch_submitted',
      actor: batch.exporterName,
      actorRole: 'exporter',
      details: `Batch ${batch.batchId} submitted for inspection`,
      batchId: newBatch.id,
    });
  }, [addAuditEntry]);

  const updateBatchStatus = useCallback((batchId: string, status: Batch['status']) => {
    setBatches(prev => prev.map(b => b.id === batchId ? { ...b, status } : b));
  }, []);

  const addInspection = useCallback((batchId: string, inspection: Omit<InspectionData, 'id'>) => {
    const inspectionData: InspectionData = {
      ...inspection,
      id: `insp-${Date.now()}`,
    };
    setBatches(prev => prev.map(b => 
      b.id === batchId 
        ? { ...b, inspectionData, status: inspection.status === 'pass' ? 'inspection' : 'submitted' }
        : b
    ));
    addAuditEntry({
      action: 'inspection_completed',
      actor: inspection.inspectorName,
      actorRole: 'qa',
      details: `Inspection ${inspection.status} for batch ${batchId}`,
      batchId,
    });
  }, [addAuditEntry]);

  const issueVC = useCallback((batchId: string, vcData: Omit<VCData, 'id' | 'qrCode'>) => {
    const vc: VCData = {
      ...vcData,
      id: `vc-${Date.now()}`,
      qrCode: `AGRIQCERT-VC-${vcData.productId}`,
    };
    setBatches(prev => prev.map(b => 
      b.id === batchId ? { ...b, vcData: vc, status: 'certified' } : b
    ));
    addAuditEntry({
      action: 'vc_issued',
      actor: vcData.qaAgency,
      actorRole: 'qa',
      details: `Verifiable Credential issued for batch ${batchId}`,
      batchId,
    });
  }, [addAuditEntry]);

  const revokeVC = useCallback((batchId: string, reason: string) => {
    setBatches(prev => prev.map(b => {
      if (b.id === batchId && b.vcData) {
        return { ...b, vcData: { ...b.vcData, status: 'revoked' }, status: 'revoked' };
      }
      return b;
    }));
    const batch = batches.find(b => b.id === batchId);
    addAuditEntry({
      action: 'vc_revoked',
      actor: 'System Admin',
      actorRole: 'admin',
      details: `Certificate revoked: ${reason}`,
      batchId,
    });
  }, [batches, addAuditEntry]);

  const verifyVC = useCallback((qrCode: string): VCData | null => {
    const batch = batches.find(b => b.vcData?.qrCode === qrCode);
    if (batch?.vcData) {
      addAuditEntry({
        action: 'vc_verified',
        actor: 'Verification System',
        actorRole: 'importer',
        details: `Certificate verified: ${qrCode}`,
        batchId: batch.id,
      });
      return batch.vcData;
    }
    return null;
  }, [batches, addAuditEntry]);

  const getBatchesByExporter = useCallback((exporterId: string) => {
    return batches.filter(b => b.exporterId === exporterId);
  }, [batches]);

  const getPendingInspections = useCallback(() => {
    return batches.filter(b => b.status === 'submitted' || b.status === 'inspection');
  }, [batches]);

  return (
    <DataContext.Provider value={{
      batches,
      auditLog,
      addBatch,
      updateBatchStatus,
      addInspection,
      issueVC,
      revokeVC,
      verifyVC,
      addAuditEntry,
      getBatchesByExporter,
      getPendingInspections,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
