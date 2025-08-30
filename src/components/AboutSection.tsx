import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="section-padding bg-muted/20">
      <div className="section-container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-left animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Passionate Data Analyst with expertise in transforming complex datasets into strategic business insights. 
                Experienced in building interactive dashboards, performing advanced analytics, and driving data-driven decision making.
              </p>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Proficient in SQL, Power BI, Tableau, Python, and Excel with a strong foundation in statistical analysis, 
                data visualization, and business intelligence. Committed to delivering actionable insights that drive 
                organizational growth and efficiency.
              </p>

              <div className="flex gap-4">
                <Button variant="outline" size="lg" className="group">
                  <Linkedin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  LinkedIn Profile
                </Button>
                <Button variant="outline" size="lg" className="group">
                  <Github className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                  GitHub Profile
                </Button>
              </div>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="card-corporate p-8">
                <h3 className="text-xl font-semibold mb-4 text-center">Core Expertise</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Business Intelligence</div>
                    <div className="text-muted-foreground">Power BI</div>
                    <div className="text-muted-foreground">Tableau</div>
                    <div className="text-muted-foreground">Excel</div>
                    <div className="text-muted-foreground">Google Sheets</div>
                  </div>
                  <div className="space-y-2">
                    <div className="font-medium text-primary">Programming</div>
                    <div className="text-muted-foreground">SQL & MySQL</div>
                    <div className="text-muted-foreground">Python</div>
                    <div className="text-muted-foreground">Pandas & NumPy</div>
                    <div className="text-muted-foreground">Data Analytics</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;