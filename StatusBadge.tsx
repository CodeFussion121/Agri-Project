import React from 'react';
import { Badge } from '@/components/ui/badge';

type Status = 'submitted' | 'inspection' | 'certified' | 'verified' | 'revoked' | 'expired' | 'valid' | 'pass' | 'fail';

interface StatusBadgeProps {
  status: Status;
}

const statusConfig: Record<Status, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' | 'pending' | 'certified' | 'revoked' }> = {
  submitted: { label: '🌱 Submitted', variant: 'secondary' },
  inspection: { label: '🔍 Under Inspection', variant: 'pending' },
  certified: { label: '📜 Certified', variant: 'certified' },
  verified: { label: '✅ Verified', variant: 'success' },
  revoked: { label: '⚠️ Revoked', variant: 'revoked' },
  expired: { label: '⏰ Expired', variant: 'warning' },
  valid: { label: '✅ Valid', variant: 'success' },
  pass: { label: '✅ Pass', variant: 'success' },
  fail: { label: '❌ Fail', variant: 'destructive' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge variant={config.variant}>
      {config.label}
    </Badge>
  );
}
