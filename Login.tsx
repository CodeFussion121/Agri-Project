import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SeedlingIcon, TruckIcon, InspectionIcon } from '@/components/icons/AgriIcons';
import { Shield, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const roleConfigs: { role: UserRole; title: string; description: string; icon: React.FC<{className?: string}>; color: string }[] = [
  {
    role: 'exporter',
    title: 'Exporter',
    description: 'Submit batches and manage certificates',
    icon: TruckIcon,
    color: 'bg-primary hover:bg-primary/90',
  },
  {
    role: 'qa',
    title: 'QA Agency',
    description: 'Inspect and certify products',
    icon: InspectionIcon,
    color: 'bg-accent hover:bg-accent/90',
  },
  {
    role: 'importer',
    title: 'Importer / Customs',
    description: 'Verify certificates and track imports',
    icon: Shield,
    color: 'bg-success hover:bg-success/90',
  },
];

const Login = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    setIsLoading(true);
    try {
      const success = await login(username, password, selectedRole);
      if (success) {
        toast({
          title: 'Welcome!',
          description: `Logged in as ${selectedRole}`,
        });
        navigate('/dashboard');
      } else {
        toast({
          title: 'Login Failed',
          description: 'Invalid credentials. Try "demo" as password.',
          variant: 'destructive',
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout showFooter={false}>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 bg-gradient-to-b from-secondary/20 to-background agri-pattern">
        <div className="w-full max-w-4xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground mb-4">
              <SeedlingIcon className="h-8 w-8" />
            </div>
            <h1 className="text-3xl font-bold">Welcome to AgriQCert</h1>
            <p className="text-muted-foreground">Select your role and sign in to continue</p>
          </div>

          {/* Role Selection */}
          {!selectedRole ? (
            <div className="grid md:grid-cols-3 gap-4">
              {roleConfigs.map((config) => (
                <Card
                  key={config.role}
                  variant="agri"
                  className="cursor-pointer transition-all duration-200 hover:scale-105"
                  onClick={() => setSelectedRole(config.role)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className={`w-14 h-14 mx-auto rounded-xl ${config.color} text-primary-foreground flex items-center justify-center mb-3`}>
                      <config.icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-lg">{config.title}</CardTitle>
                    <CardDescription>{config.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          ) : (
            /* Login Form */
            <Card variant="elevated" className="max-w-md mx-auto">
              <CardHeader className="text-center">
                <div className={`w-14 h-14 mx-auto rounded-xl ${roleConfigs.find(r => r.role === selectedRole)?.color} text-primary-foreground flex items-center justify-center mb-3`}>
                  {React.createElement(roleConfigs.find(r => r.role === selectedRole)!.icon, { className: 'h-7 w-7' })}
                </div>
                <CardTitle>
                  {roleConfigs.find(r => r.role === selectedRole)?.title} Login
                </CardTitle>
                <CardDescription>
                  Enter your credentials to access your dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">{t('auth.username')}</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">{t('auth.password')}</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="text-xs text-muted-foreground bg-muted p-3 rounded-lg">
                    💡 Demo: Enter any username with password "demo"
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setSelectedRole(null)}
                    >
                      Back
                    </Button>
                    <Button type="submit" variant="agri" className="flex-1" disabled={isLoading}>
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {t('auth.login')}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Login;
