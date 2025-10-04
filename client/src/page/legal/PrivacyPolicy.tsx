import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react";
import Logo from "@/components/logo";

const PrivacyPolicy = () => {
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
                Privacy Policy
              </CardTitle>
              <p className="text-center text-muted-foreground">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none space-y-6">
              <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg mb-6">
                <Shield className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">
                  We are committed to protecting your privacy and ensuring the security of your personal information.
                </p>
              </div>

              <section>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  1. Information We Collect
                </h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">Personal Information:</h4>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Name and email address (required for account creation)</li>
                      <li>Phone number (optional)</li>
                      <li>Profile picture (optional)</li>
                      <li>Company and job title information (optional)</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Usage Data:</h4>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1">
                      <li>Log data including IP address, browser type, and device information</li>
                      <li>Usage patterns and feature interactions within the application</li>
                      <li>Project and task data you create within workspaces</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  2. How We Use Your Information
                </h3>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Service Provision:</strong> To create and manage your account, workspaces, and projects</li>
                  <li><strong>Communication:</strong> To send important updates, notifications, and support responses</li>
                  <li><strong>Improvement:</strong> To analyze usage patterns and improve our service features</li>
                  <li><strong>Security:</strong> To detect and prevent fraudulent activities and security breaches</li>
                  <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-primary" />
                  3. Data Security and Storage
                </h3>
                <div className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate security measures to protect your personal information against unauthorized access, 
                    alteration, disclosure, or destruction. Your data is stored securely using industry-standard encryption methods.
                  </p>
                  
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">Security Measures Include:</h4>
                    <ul className="list-disc pl-6 text-muted-foreground space-y-1 text-sm">
                      <li>Encrypted data transmission (HTTPS/TLS)</li>
                      <li>Secure database storage with encryption at rest</li>
                      <li>Regular security audits and updates</li>
                      <li>Access controls and authentication mechanisms</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">4. Data Sharing and Third Parties</h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  We do not sell, trade, or otherwise transfer your personal information to third parties without your explicit consent, except in the following circumstances:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li><strong>Service Providers:</strong> Trusted partners who assist us in operating our service (e.g., hosting, analytics)</li>
                  <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                  <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets</li>
                </ul>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">5. Your Rights and Choices</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Access & Portability</h4>
                    <p className="text-sm text-muted-foreground">Request a copy of your personal data and export your content.</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Correction</h4>
                    <p className="text-sm text-muted-foreground">Update or correct your personal information at any time.</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Deletion</h4>
                    <p className="text-sm text-muted-foreground">Request deletion of your account and associated data.</p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">Opt-out</h4>
                    <p className="text-sm text-muted-foreground">Unsubscribe from non-essential communications.</p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">6. Cookies and Tracking</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We use cookies and similar tracking technologies to enhance your experience, remember your preferences, 
                  and analyze how you use our service. You can control cookie settings through your browser preferences.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">7. Children's Privacy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our service is not intended for children under 13 years of age. We do not knowingly collect personal 
                  information from children under 13. If we discover such information has been collected, we will delete it promptly.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">8. International Data Transfers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your information may be transferred to and processed in countries other than your own. We ensure appropriate 
                  safeguards are in place to protect your data during such transfers.
                </p>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">9. Contact Information</h3>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-muted-foreground mb-3">
                    If you have any questions about this Privacy Policy or our data practices, please contact us:
                  </p>
                  <div className="space-y-2 text-sm">
                    <p><strong>Developer:</strong> Sanket Mane</p>
                    <p><strong>Email:</strong> <a href="mailto:contactsanket1@gmail.com" className="text-primary hover:underline">contactsanket1@gmail.com</a></p>
                    <p><strong>Phone:</strong> <a href="tel:+917310013030" className="text-primary hover:underline">+91 7310013030</a></p>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold mb-3">10. Changes to This Privacy Policy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
                  Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy 
                  Policy periodically for any changes.
                </p>
              </section>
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

export default PrivacyPolicy;