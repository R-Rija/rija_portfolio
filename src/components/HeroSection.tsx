import { Button } from "@/components/ui/button";
import { Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import rijaAvatar from "@/assets/rija-avatar.jpg";

const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_hsl(var(--primary))_0%,transparent_50%),radial-gradient(circle_at_80%_20%,_hsl(var(--accent))_0%,transparent_50%)] opacity-[0.15]"></div>
      
      <div className="section-container relative">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <div className="mb-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                <span className="text-gradient">Results-driven</span>
                <br />
                <span className="text-foreground">Data Analyst</span>
              </h1>
              <div className="text-lg md:text-xl text-muted-foreground mb-2">
                SQL | Power BI | Tableau | Python
              </div>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                Turning complex data into actionable insights for business growth.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button variant="hero" size="lg" className="group">
                <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
              <Button variant="corporate" size="lg" className="group">
                <ExternalLink className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                View My Work
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start">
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
          </div>

          {/* Avatar */}
          <div className="flex-shrink-0 animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-20 scale-110"></div>
              <img
                src={rijaAvatar}
                alt="Rija - Data Analyst"
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-hero border-4 border-background"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;