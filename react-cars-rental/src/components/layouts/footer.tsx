import { Facebook, Instagram, Twitter, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-neutral-50 dark:bg-neutral-950 border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <img src="/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
              <h3 className="text-xl font-bold tracking-tight">CarRental</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Find your perfect ride with us. Premium cars, transparent pricing, and the best service in town.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="p-2 rounded-full bg-white dark:bg-white/5 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white dark:bg-white/5 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white dark:bg-white/5 border border-border text-muted-foreground hover:text-primary hover:border-primary transition-all hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-base font-bold mb-6 text-foreground">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all flex items-center">
                  <ArrowUpRight className="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100" />
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/cars" className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all">
                  Our Fleet
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground text-sm hover:text-primary hover:translate-x-1 transition-all">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h4 className="text-base font-bold mb-6 text-foreground">Information</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/terms" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h4 className="text-base font-bold mb-6 text-foreground">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="p-1.5 bg-primary/10 rounded-md text-primary mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-muted-foreground text-sm leading-relaxed">
                  123 Innovation Blvd,<br/>Casablanca, Morocco
                </span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-1.5 bg-primary/10 rounded-md text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="text-muted-foreground text-sm">+212 5 22 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="p-1.5 bg-primary/10 rounded-md text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="text-muted-foreground text-sm">support@carrental.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Section */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            © {currentYear} CarRental. All rights reserved. Made with 💜.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Privacy
            </Link>
            <Link to="/terms" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}