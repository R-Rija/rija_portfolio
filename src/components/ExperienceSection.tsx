import { Calendar, MapPin, Building } from "lucide-react";

const experiences = [
  {
    company: "Infochola Solutions",
    position: "Associate Data Analyst Trainee",
    period: "May 2025 – Present",
    location: "Remote",
    description: "Advanced data analysis training program focusing on real-world business scenarios, dashboard development, and strategic data insights.",
    highlights: [
      "Developed comprehensive data analysis skills",
      "Created interactive business dashboards",
      "Collaborated on data-driven solutions"
    ]
  },
  {
    company: "Edunet Foundation",
    position: "Power BI Analyst Intern",
    period: "Jan 2025 – Feb 2025",
    location: "Remote",
    description: "Specialized internship focused on Power BI development, data visualization, and business intelligence solutions.",
    highlights: [
      "Built interactive Power BI dashboards",
      "Optimized data models for performance",
      "Created automated reporting solutions"
    ]
  },
  {
    company: "Codtech IT Solutions",
    position: "Data Analyst Intern",
    period: "Aug 2024 – Oct 2024",
    location: "Remote",
    description: "Comprehensive data analysis internship covering SQL, Python, and data visualization across multiple business domains.",
    highlights: [
      "Performed complex SQL data analysis",
      "Developed Python-based analytics solutions",
      "Created data visualization reports"
    ]
  }
];

const ExperienceSection = () => {
  return (
    <section className="section-padding bg-muted/20">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Building expertise through hands-on experience in data analysis and business intelligence
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-border"></div>

            {experiences.map((experience, index) => (
              <div
                key={experience.company}
                className={`relative flex items-center mb-12 animate-slide-up ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 bg-primary rounded-full border-4 border-background shadow-md z-10"></div>

                {/* Content card */}
                <div className={`ml-12 md:ml-0 flex-1 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="card-corporate p-6">
                    <div className="flex flex-wrap items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-card-foreground mb-1">
                          {experience.position}
                        </h3>
                        <div className="flex items-center gap-2 text-primary font-medium mb-2">
                          <Building className="w-4 h-4" />
                          {experience.company}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {experience.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {experience.location}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {experience.description}
                    </p>

                    <div className="space-y-2">
                      {experience.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-muted-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;