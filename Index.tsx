import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  SeedlingIcon, 
  CertificateIcon, 
  QRCodeIcon, 
  VerifiedIcon, 
  FarmIcon, 
  TruckIcon 
} from '@/components/icons/AgriIcons';
import { ArrowRight, Shield, Globe, Zap, Users, CheckCircle } from 'lucide-react';

const Index = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: FarmIcon,
      title: 'Full Traceability',
      description: 'Track products from farm to export with complete transparency and detailed batch history.',
    },
    {
      icon: VerifiedIcon,
      title: 'Instant Verification',
      description: 'Verify authenticity instantly with QR codes and blockchain-backed credentials.',
    },
    {
      icon: CertificateIcon,
      title: 'Digital Certification',
      description: 'Issue tamper-proof verifiable credentials that meet international standards.',
    },
    {
      icon: Globe,
      title: 'Global Compliance',
      description: 'Meet ISO and international trade safety standards with comprehensive documentation.',
    },
  ];

  const roles = [
    {
      title: 'Exporter',
      description: 'Submit batches, upload documents, and receive digital certificates for your agricultural products.',
      icon: TruckIcon,
      color: 'bg-primary',
    },
    {
      title: 'QA Agency',
      description: 'Inspect batches, verify quality parameters, and issue verifiable credentials.',
      icon: Shield,
      color: 'bg-accent',
    },
    {
      title: 'Importer / Customs',
      description: 'Verify certificates instantly, view complete supply chain history, and ensure compliance.',
      icon: CheckCircle,
      color: 'bg-success',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Batches Certified' },
    { value: '500+', label: 'Exporters' },
    { value: '50+', label: 'Countries' },
    { value: '99.9%', label: 'Verification Rate' },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-secondary/30 to-background agri-pattern">
        <div className="container px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium animate-slide-up">
              <SeedlingIcon className="h-4 w-4" />
              <span>Digital Product Passport for Agriculture</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight animate-slide-up-delay-1">
              <span className="text-primary">Secure</span> Agricultural
              <br />
              <span className="text-primary">Certification</span> Platform
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up-delay-2">
              AgriQCert provides verifiable digital credentials for agricultural exports, 
              ensuring quality and authenticity from farm to global markets.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/login">
                  {t('hero.getStarted')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="agri-outline" size="xl">
                <Link to="/verify">
                  Verify Certificate
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-2xl" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/50 rounded-full blur-3xl" />
      </section>

      {/* Stats Section */}
      <section className="border-y bg-card">
        <div className="container px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform Features</h2>
            <p className="text-muted-foreground">
              Everything you need to certify, verify, and trace agricultural products globally.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} variant="agri" className="group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-20 md:py-28 bg-muted/50 leaf-pattern">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">For Every Stakeholder</h2>
            <p className="text-muted-foreground">
              Role-based dashboards designed for each participant in the agricultural supply chain.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role, index) => (
              <Card key={index} variant="elevated" className="text-center">
                <CardHeader className="pb-4">
                  <div className={`w-16 h-16 mx-auto rounded-2xl ${role.color} text-primary-foreground flex items-center justify-center mb-4`}>
                    <role.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{role.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{role.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28">
        <div className="container px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground">
              Simple, secure, and transparent certification process.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { step: '1', emoji: '🌱', title: 'Submit Batch', desc: 'Exporter submits product details' },
                { step: '2', emoji: '🔍', title: 'QA Inspection', desc: 'Quality agency inspects batch' },
                { step: '3', emoji: '📜', title: 'Get Certified', desc: 'VC issued with QR code' },
                { step: '4', emoji: '✅', title: 'Verify Anywhere', desc: 'Importers verify instantly' },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-secondary text-4xl flex items-center justify-center mb-4">
                    {item.emoji}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Certify Your Products?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of exporters, QA agencies, and importers using AgriQCert 
            for secure agricultural product certification.
          </p>
          <Button asChild variant="secondary" size="xl">
            <Link to="/login">
              Start Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
