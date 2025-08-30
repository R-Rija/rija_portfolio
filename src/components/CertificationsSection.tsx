import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    name: "Microsoft Certified: Power BI Data Analyst Associate",
    issuer: "Microsoft",
    code: "PL-300",
    date: "2024",
    description: "Advanced certification demonstrating expertise in Power BI data modeling, visualization, and analytics.",
    skills: ["Power BI", "DAX", "Data Modeling", "Analytics"],
    credentialUrl: "#"
  },
  {
    name: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    code: "Professional Certificate",
    date: "2024",
    description: "Comprehensive program covering data analysis, visualization, and business intelligence fundamentals.",
    skills: ["Data Analysis", "SQL", "Tableau", "R Programming"],
    credentialUrl: "#"
  },
  {
    name: "Python for Data Science",
    issuer: "IBM",
    code: "Professional Certificate",
    date: "2024",
    description: "Specialized certification in Python programming for data science and analytics applications.",
    skills: ["Python", "Pandas", "NumPy", "Data Science"],
    credentialUrl: "#"
  },
  {
    name: "Tata Data Visualization",
    issuer: "Forage",
    code: "Virtual Experience",
    date: "2024",
    description: "Practical experience in data visualization and business insights for enterprise-level consulting.",
    skills: ["Data Visualization", "Business Analysis", "Consulting"],
    credentialUrl: "#"
  }
];

const CertificationsSection = () => {
  return (
    <section className="section-padding bg-muted/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            Certifications & Training
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Professional certifications validating expertise in data analytics and business intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={cert.name}
              className="card-corporate p-6 group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Award className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-card-foreground leading-tight">
                      {cert.name}
                    </h3>
                    <span className="text-sm text-muted-foreground whitespace-nowrap ml-4">
                      {cert.date}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary font-medium">{cert.issuer}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{cert.code}</span>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {cert.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 text-xs font-medium bg-accent/10 text-accent rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <Button variant="outline" size="sm" className="group">
                    <ExternalLink className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    View Credential
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;