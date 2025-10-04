import { Link } from "react-router-dom";
import { Heart, Github, Mail, Phone } from "lucide-react";
import { LEGAL_ROUTES } from "@/routes/common/routePaths";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="px-3 lg:px-20 py-6">
        <div className="flex flex-col items-center gap-4 text-center">
          {/* Developer Credits */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 fill-red-500 text-red-500" />
            <span>by</span>
            <a
              href="https://github.com/SanketsMane"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline flex items-center gap-1"
            >
              <Github className="h-4 w-4" />
              Sanket Mane
            </a>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-muted-foreground">
            <a
              href="mailto:contactsanket1@gmail.com"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Mail className="h-3 w-3" />
              contactsanket1@gmail.com
            </a>
            <a
              href="tel:+917310013030"
              className="flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Phone className="h-3 w-3" />
              +91 7310013030
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link 
              to={LEGAL_ROUTES.ABOUT}
              className="hover:text-foreground transition-colors hover:underline"
            >
              About
            </Link>
            <span>•</span>
            <Link 
              to={LEGAL_ROUTES.TERMS_OF_SERVICE}
              className="hover:text-foreground transition-colors hover:underline"
            >
              Terms of Service
            </Link>
            <span>•</span>
            <Link 
              to={LEGAL_ROUTES.PRIVACY_POLICY}
              className="hover:text-foreground transition-colors hover:underline"
            >
              Privacy Policy
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Sprintify. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;