import React from 'react';
import { cn } from '@/lib/utils';
import { Sprout, Search, FileCheck, CheckCircle } from 'lucide-react';

interface ProgressTrackerProps {
  currentStatus: 'submitted' | 'inspection' | 'certified' | 'verified' | 'revoked';
}

const stages = [
  { key: 'submitted', label: 'Submitted', icon: Sprout, emoji: '🌱' },
  { key: 'inspection', label: 'Under Inspection', icon: Search, emoji: '🔍' },
  { key: 'certified', label: 'Certified', icon: FileCheck, emoji: '📜' },
  { key: 'verified', label: 'Verified', icon: CheckCircle, emoji: '✅' },
];

export function ProgressTracker({ currentStatus }: ProgressTrackerProps) {
  const currentIndex = stages.findIndex(s => s.key === currentStatus);
  const isRevoked = currentStatus === 'revoked';

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = index <= currentIndex && !isRevoked;
          const isCurrent = index === currentIndex && !isRevoked;
          
          return (
            <React.Fragment key={stage.key}>
              <div className="flex flex-col items-center gap-2">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground",
                    isCurrent && "ring-4 ring-primary/30 scale-110",
                    isRevoked && index <= currentIndex && "bg-destructive"
                  )}
                >
                  <span className="text-xl">{stage.emoji}</span>
                </div>
                <span
                  className={cn(
                    "text-xs font-medium text-center",
                    isActive ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {stage.label}
                </span>
              </div>
              {index < stages.length - 1 && (
                <div
                  className={cn(
                    "flex-1 h-1 mx-2 rounded-full transition-all duration-300",
                    index < currentIndex && !isRevoked
                      ? "bg-primary"
                      : "bg-muted"
                  )}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
      {isRevoked && (
        <div className="mt-4 p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-center">
          <span className="text-destructive font-medium">⚠️ Certificate Revoked</span>
        </div>
      )}
    </div>
  );
}
