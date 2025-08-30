import { Database, BarChart3, Code, TrendingUp, FileSpreadsheet, PieChart } from "lucide-react";

const skills = [
  {
    category: "Business Intelligence",
    icon: BarChart3,
    skills: ["Power BI", "Tableau", "Excel", "Google Sheets"],
    color: "text-primary"
  },
  {
    category: "Programming",
    icon: Code,
    skills: ["SQL", "MySQL", "Python", "Pandas", "NumPy"],
    color: "text-accent"
  },
  {
    category: "Data Analytics",
    icon: TrendingUp,
    skills: ["ETL", "Data Wrangling", "EDA", "KPI Tracking"],
    color: "text-primary-glow"
  },
  {
    category: "Visualization",
    icon: PieChart,
    skills: ["Interactive Dashboards", "Reports", "Data Storytelling"],
    color: "text-accent"
  },
  {
    category: "Database Management",
    icon: Database,
    skills: ["Query Optimization", "Data Modeling", "Database Design"],
    color: "text-primary"
  },
  {
    category: "Analytics Tools",
    icon: FileSpreadsheet,
    skills: ["Advanced Excel", "Pivot Tables", "Statistical Analysis"],
    color: "text-accent"
  }
];

const SkillsSection = () => {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Comprehensive toolkit for data analysis, visualization, and business intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.category}
              className="card-corporate p-6 text-center group animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <skill.icon className={`w-12 h-12 mx-auto ${skill.color} group-hover:scale-110 transition-transform duration-300`} />
              </div>
              
              <h3 className="text-lg font-semibold mb-4 text-card-foreground">
                {skill.category}
              </h3>
              
              <div className="space-y-2">
                {skill.skills.map((item) => (
                  <div key={item} className="text-sm text-muted-foreground bg-muted/40 rounded-lg px-3 py-2">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;