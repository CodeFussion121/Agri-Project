import React, { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { useData, VCData } from '@/contexts/DataContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { QRCodeIcon, VerifiedIcon, CertificateIcon, FarmIcon } from '@/components/icons/AgriIcons';
import { Camera, Upload, Search, CheckCircle, XCircle, AlertTriangle, Leaf, Building, Calendar, MapPin } from 'lucide-react';

const Verify = () => {
  const { t } = useLanguage();
  const { verifyVC, batches } = useData();
  const [qrInput, setQrInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    status: 'idle' | 'valid' | 'invalid' | 'revoked';
    data?: VCData;
  }>({ status: 'idle' });

  const handleVerify = () => {
    if (!qrInput.trim()) return;
    
    const result = verifyVC(qrInput.trim());
    
    if (result) {
      if (result.status === 'revoked') {
        setVerificationResult({ status: 'revoked', data: result });
      } else {
        setVerificationResult({ status: 'valid', data: result });
      }
    } else {
      setVerificationResult({ status: 'invalid' });
    }
  };

  // Demo: Show available QR codes for testing
  const availableQRCodes = batches.filter(b => b.vcData).map(b => b.vcData!.qrCode);

  return (
    <Layout>
      <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-secondary/20 to-background agri-pattern">
        <div className="container px-4 py-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4">
              <VerifiedIcon className="h-8 w-8" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">{t('verify.title')}</h1>
            <p className="text-muted-foreground">
              Scan or enter a QR code to instantly verify the authenticity of agricultural product certificates.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Verification Input */}
            <Card variant="elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QRCodeIcon className="h-5 w-5 text-primary" />
                  Verify Certificate
                </CardTitle>
                <CardDescription>Enter the QR code or certificate ID to verify</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* QR Upload Area */}
                <div className="border-2 border-dashed rounded-xl p-8 text-center hover:border-primary/50 transition-colors">
                  <Camera className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground mb-2">Drag & drop QR code image</p>
                  <div className="flex gap-2 justify-center">
                    <Button variant="agri-outline" size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Image
                    </Button>
                    <Button variant="agri-outline" size="sm">
                      <Camera className="mr-2 h-4 w-4" />
                      Use Camera
                    </Button>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or enter code manually</span>
                  </div>
                </div>

                {/* Manual Input */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter QR code or certificate ID"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                  />
                  <Button variant="agri" onClick={handleVerify}>
                    <Search className="mr-2 h-4 w-4" />
                    Verify
                  </Button>
                </div>

                {/* Demo Helper */}
                {availableQRCodes.length > 0 && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs text-muted-foreground mb-2">📌 Demo: Try these QR codes</p>
                    <div className="flex flex-wrap gap-2">
                      {availableQRCodes.map((code) => (
                        <Badge
                          key={code}
                          variant="agri-light"
                          className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                          onClick={() => setQrInput(code)}
                        >
                          {code}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Verification Result */}
            <Card variant={
              verificationResult.status === 'valid' ? 'success' :
              verificationResult.status === 'revoked' ? 'destructive' :
              verificationResult.status === 'invalid' ? 'warning' : 'bordered'
            }>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {verificationResult.status === 'valid' && <CheckCircle className="h-5 w-5 text-success" />}
                  {verificationResult.status === 'revoked' && <AlertTriangle className="h-5 w-5 text-destructive" />}
                  {verificationResult.status === 'invalid' && <XCircle className="h-5 w-5 text-warning" />}
                  {verificationResult.status === 'idle' && <CertificateIcon className="h-5 w-5 text-muted-foreground" />}
                  Verification Result
                </CardTitle>
              </CardHeader>
              <CardContent>
                {verificationResult.status === 'idle' && (
                  <div className="text-center py-12">
                    <QRCodeIcon className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Enter a QR code to see verification results</p>
                  </div>
                )}

                {verificationResult.status === 'invalid' && (
                  <div className="text-center py-8">
                    <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                      <XCircle className="h-10 w-10 text-destructive" />
                    </div>
                    <h3 className="text-xl font-bold text-destructive mb-2">Invalid or Tampered</h3>
                    <p className="text-muted-foreground">
                      This certificate could not be verified. It may be invalid, tampered, or does not exist in our system.
                    </p>
                  </div>
                )}

                {verificationResult.status === 'revoked' && verificationResult.data && (
                  <div className="space-y-4">
                    <div className="text-center py-4 border-b">
                      <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-3">
                        <AlertTriangle className="h-8 w-8 text-destructive" />
                      </div>
                      <h3 className="text-xl font-bold text-destructive">Certificate Revoked</h3>
                      <p className="text-sm text-muted-foreground">This certificate has been revoked and is no longer valid.</p>
                    </div>
                    <VerificationDetails data={verificationResult.data} />
                  </div>
                )}

                {verificationResult.status === 'valid' && verificationResult.data && (
                  <div className="space-y-4">
                    <div className="text-center py-4 border-b">
                      <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-3">
                        <CheckCircle className="h-8 w-8 text-success" />
                      </div>
                      <h3 className="text-xl font-bold text-success">Valid Certificate</h3>
                      <p className="text-sm text-muted-foreground">This product has been verified as authentic.</p>
                    </div>
                    <VerificationDetails data={verificationResult.data} />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

function VerificationDetails({ data }: { data: VCData }) {
  return (
    <div className="space-y-4">
      {/* Product Info */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
          <Leaf className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Product ID</p>
            <p className="font-medium">{data.productId}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Building className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Exporter</p>
            <p className="font-medium">{data.exporterName}</p>
          </div>
        </div>
      </div>

      {/* Farm Details */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Farm Location</p>
            <p className="font-medium">{data.farmDetails.location}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Calendar className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Harvest Date</p>
            <p className="font-medium">{data.farmDetails.harvestDate}</p>
          </div>
        </div>
      </div>

      {/* Certification Info */}
      <div className="p-4 bg-muted rounded-lg">
        <h4 className="font-medium mb-3">Certification Details</h4>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">QA Agency</p>
            <p className="font-medium">{data.qaAgency}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Certified On</p>
            <p className="font-medium">{new Date(data.certificationDate).toLocaleDateString()}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Quality Score</p>
            <p className="font-medium">{data.inspectionResults.visualQualityScore}/100</p>
          </div>
          <div>
            <p className="text-muted-foreground">Moisture Level</p>
            <p className="font-medium">{data.inspectionResults.moistureLevel}%</p>
          </div>
        </div>
      </div>

      {/* ISO Certifications */}
      <div className="flex flex-wrap gap-2">
        {data.inspectionResults.isoValues.iso9001 && <Badge variant="agri-light">ISO 9001</Badge>}
        {data.inspectionResults.isoValues.iso22000 && <Badge variant="agri-light">ISO 22000</Badge>}
        {data.inspectionResults.isoValues.iso14001 && <Badge variant="agri-light">ISO 14001</Badge>}
      </div>

      {/* Timestamp */}
      <p className="text-xs text-muted-foreground text-center">
        Verified at: {new Date().toLocaleString()}
      </p>
    </div>
  );
}

export default Verify;
