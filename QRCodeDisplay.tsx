import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Share2, Leaf } from 'lucide-react';

interface QRCodeDisplayProps {
  qrCode: string;
  productName: string;
  batchId: string;
  certificationDate: string;
}

export function QRCodeDisplay({ qrCode, productName, batchId, certificationDate }: QRCodeDisplayProps) {
  // Generate a styled QR code placeholder (in production, use a real QR library)
  const generateQRPattern = () => {
    // Simple visual representation - in production use qrcode.react or similar
    return (
      <div className="relative w-48 h-48 mx-auto">
        {/* QR Code Background */}
        <div className="absolute inset-0 bg-primary-foreground rounded-xl p-3">
          {/* QR Grid Pattern */}
          <div className="w-full h-full grid grid-cols-7 gap-0.5">
            {Array.from({ length: 49 }).map((_, i) => {
              // Create a deterministic pattern based on the QR code string
              const hash = qrCode.charCodeAt(i % qrCode.length) + i;
              const isFilled = hash % 3 !== 0;
              const isCorner = (i < 3 || (i > 3 && i < 7)) && (i < 14 || i % 7 < 3) ||
                              (i >= 42 && i < 45) || (i >= 45 && i % 7 < 3);
              
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-sm ${
                    isCorner ? 'bg-primary' :
                    isFilled ? 'bg-primary' : 'bg-transparent'
                  }`}
                />
              );
            })}
          </div>
          {/* Center Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Leaf className="h-6 w-6 text-primary-foreground" />
            </div>
          </div>
        </div>
        {/* Decorative Border */}
        <div className="absolute -inset-1 border-4 border-primary rounded-2xl" />
      </div>
    );
  };

  return (
    <Card variant="agri" className="max-w-sm mx-auto">
      <CardHeader className="text-center">
        <Badge variant="agri" className="w-fit mx-auto mb-2">
          AgriQCert Verified
        </Badge>
        <CardTitle>{productName}</CardTitle>
        <CardDescription>Batch: {batchId}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* QR Code */}
        <div className="bg-secondary/30 rounded-xl p-6">
          {generateQRPattern()}
        </div>

        {/* QR Code Value */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Certificate ID</p>
          <p className="font-mono text-sm bg-muted px-3 py-1 rounded-lg inline-block">
            {qrCode}
          </p>
        </div>

        {/* Certification Info */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Certified: {new Date(certificationDate).toLocaleDateString()}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button variant="agri-outline" className="flex-1" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button variant="agri-outline" className="flex-1" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
        </div>

        {/* Label Design */}
        <div className="border-2 border-dashed border-primary/30 rounded-lg p-4 text-center bg-secondary/20">
          <p className="text-xs text-muted-foreground mb-2">🏷️ Print-ready label design</p>
          <div className="flex items-center justify-center gap-2">
            <Leaf className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">AgriQCert</span>
          </div>
          <p className="text-xs mt-1">{productName}</p>
          <p className="text-xs text-muted-foreground">{batchId}</p>
        </div>
      </CardContent>
    </Card>
  );
}
