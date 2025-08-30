import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold text-gradient mb-2">Rija</div>
            <p className="text-muted-foreground text-sm">
              Data Analyst turning insights into impact
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform">
              <Linkedin className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </Button>
          </div>

          {/* Back to Top */}
          <div className="flex justify-end">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={scrollToTop}
              className="group"
            >
              <ArrowUp className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Back to Top
            </Button>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} Rija. Built with passion for data and design.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;