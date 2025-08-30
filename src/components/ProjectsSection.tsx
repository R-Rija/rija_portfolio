import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "HR Analytics Dashboard",
    description: "Comprehensive Tableau dashboard analyzing workforce metrics, employee retention, and performance indicators to optimize HR strategies and workforce planning.",
    technologies: ["Tableau", "SQL", "Excel", "Data Visualization"],
    highlights: [
      "Improved retention insights by 35%",
      "Automated workforce planning reports",
      "Interactive KPI tracking system"
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&crop=center",
    github: "#",
    demo: "#"
  },
  {
    title: "Chocolate Sales Performance Analysis",
    description: "End-to-end analysis of chocolate sales data using Power BI, SQL, and Excel to identify trends, optimize inventory, and drive revenue growth strategies.",
    technologies: ["Power BI", "SQL", "Excel", "MySQL"],
    highlights: [
      "Identified 20% revenue growth opportunities",
      "Optimized inventory management",
      "Created automated sales reporting"
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&crop=center",
    github: "#",
    demo: "#"
  },
  {
    title: "Customer Segmentation Analytics",
    description: "Python-based customer segmentation analysis using machine learning techniques to identify high-value customers and optimize marketing strategies.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    highlights: [
      "Segmented 10K+ customer records",
      "Improved targeting accuracy by 40%",
      "Reduced marketing costs by 25%"
    ],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&crop=center",
    github: "#",
    demo: "#"
  }
];

const ProjectsSection = () => {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Real-world data analysis projects showcasing technical expertise and business impact
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="card-corporate overflow-hidden group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Action buttons overlay */}
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button variant="secondary" size="sm">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button variant="hero" size="sm">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-card-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <div className="space-y-2 mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button variant="default" size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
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

export default ProjectsSection;