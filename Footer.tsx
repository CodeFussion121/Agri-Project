import React from 'react';
import { Link } from 'react-router-dom';
import { SeedlingIcon } from '@/components/icons/AgriIcons';

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <SeedlingIcon className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl">
                Agri<span className="text-primary">QCert</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Secure digital product passports for agricultural exports. 
              Ensuring quality from farm to table.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/login" className="hover:text-foreground transition-colors">Exporter Portal</Link></li>
              <li><Link to="/login" className="hover:text-foreground transition-colors">QA Agency Portal</Link></li>
              <li><Link to="/verify" className="hover:text-foreground transition-colors">Verify Certificate</Link></li>
              <li><Link to="/traceability" className="hover:text-foreground transition-colors">Traceability</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>contact@agriqcert.com</li>
              <li>+91 1234 567 890</li>
              <li>New Delhi, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 AgriQCert. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
