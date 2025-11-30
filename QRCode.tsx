import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useData } from '@/contexts/DataContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { QRCodeDisplay } from '@/components/QRCodeDisplay';
import { QRCodeIcon } from '@/components/icons/AgriIcons';
import { AlertCircle } from 'lucide-react';

const QRCodePage = () => {
  const { batches } = useData();
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');

  const certifiedBatches = batches.filter(b => b.vcData);
  const selectedBatch = certifiedBatches.find(b => b.id === selectedBatchId);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-secondary/20 to-background agri-pattern">
        <div className="container px-4 py-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4">
              <QRCodeIcon className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">QR Code Generator</h1>
            <p className="text-muted-foreground">
              Generate and download QR codes for certified agricultural products.
            </p>
          </div>

          {/* Batch Selector */}
          <Card variant="elevated" className="max-w-md mx-auto mb-8">
            <CardHeader>
              <CardTitle>Select Certified Batch</CardTitle>
              <CardDescription>Choose a batch to generate its QR code</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={selectedBatchId} onValueChange={setSelectedBatchId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a certified batch" />
                </SelectTrigger>
                <SelectContent>
                  {certifiedBatches.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground">
                      <AlertCircle className="h-5 w-5 mx-auto mb-2" />
                      <p className="text-sm">No certified batches available</p>
                    </div>
                  ) : (
                    certifiedBatches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.productName} - {batch.batchId}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* QR Code Display */}
          {selectedBatch && selectedBatch.vcData && (
            <QRCodeDisplay
              qrCode={selectedBatch.vcData.qrCode}
              productName={selectedBatch.productName}
              batchId={selectedBatch.batchId}
              certificationDate={selectedBatch.vcData.certificationDate}
            />
          )}

          {!selectedBatch && (
            <Card variant="bordered" className="max-w-md mx-auto">
              <CardContent className="py-16 text-center">
                <QRCodeIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">Select a batch to generate QR code</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default QRCodePage;
