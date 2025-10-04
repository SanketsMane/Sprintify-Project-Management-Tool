import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Github } from "lucide-react";
import Logo from "@/components/logo";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-muted/50">
      <div className="container max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="font-medium text-lg">Sprintify</span>
          </div>
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to App
            </Button>
          </Link>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-center">
                Terms of Service
              </CardTitle>
              <p className="text-center text-muted-foreground">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none space-y-6">
              <section>
                <h3 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using Sprintify ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. 
                  If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">2. Description of Service</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Sprintify is a B2B project management platform that provides workspace management, task tracking, team collaboration, 
                  and project organization tools. The service is provided "as is" and is intended for business and professional use.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">3. User Responsibilities</h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                  <li>You agree to use the service in compliance with all applicable laws and regulations</li>
                  <li>You will not use the service for any unlawful or prohibited activities</li>
                  <li>You are responsible for all content and data uploaded to your workspace</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">4. Privacy and Data Protection</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We are committed to protecting your privacy. Please review our Privacy Policy, which also governs your use of the Service, 
                  to understand our practices regarding the collection and use of your information.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">5. Intellectual Property</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The service and its original content, features, and functionality are and will remain the exclusive property of Sprintify 
                  and its licensors. The service is protected by copyright, trademark, and other laws.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">6. Limitation of Liability</h3>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall Sprintify, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, 
                  use, goodwill, or other intangible losses, resulting from your use of the service.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">7. Termination</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, 
                  under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">8. Changes to Terms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, 
                  we will provide at least 30 days notice prior to any new terms taking effect.
                </p>
              </section>
            </CardContent>
          </Card>

          {/* Developer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-semibold">Developer Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">SM</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Sanket Mane</h4>
                    <p className="text-muted-foreground">Full Stack Developer</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href="mailto:contactsanket1@gmail.com" className="font-medium hover:text-primary">
                        contactsanket1@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Phone className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a href="tel:+917310013030" className="font-medium hover:text-primary">
                        +91 7310013030
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 md:col-span-2">
                    <Github className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">GitHub Profile</p>
                      <a 
                        href="https://github.com/SanketsMane" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-medium hover:text-primary flex items-center gap-2"
                      >
                        github.com/SanketsMane
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground py-6">
            <p>© 2025 Sprintify. All rights reserved.</p>
            <p className="mt-1">Developed by Sanket Mane</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;