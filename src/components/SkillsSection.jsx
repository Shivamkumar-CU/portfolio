import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Programming Languages
  { name: "C++", level: 90, category: "programming" },
  { name: "C", level: 80, category: "programming" },
  { name: "JavaScript", level: 85, category: "programming" },

  // Frontend
  { name: "HTML5", level: 90, category: "frontend" },
  { name: "CSS3", level: 85, category: "frontend" },
  { name: "React.js", level: 80, category: "frontend" },
  { name: "Bootstrap", level: 80, category: "frontend" },
  { name: "Responsive Design", level: 85, category: "frontend" },

  // Database & Tools
  { name: "MySQL", level: 80, category: "database" },
  { name: "Git", level: 75, category: "database" },
  { name: "GitHub", level: 80, category: "database" },
  { name: "VS Code", level: 90, category: "database" },

  // Core CS
  { name: "Data Structures & Algorithms", level: 90, category: "core" },
  { name: "OOPs", level: 85, category: "core" },
  { name: "DBMS", level: 85, category: "core" },
  { name: "Operating Systems", level: 75, category: "core" },
  { name: "Computer Networks", level: 75, category: "core" },
];

const categories = [
  "all",
  "programming",
  "frontend",
  "database",
  "core",
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Technologies and concepts I use to build modern web applications and
          solve complex programming problems.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-xl shadow-md border border-border card-hover"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className="text-sm text-primary font-medium">
                  {skill.level}%
                </span>
              </div>

              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};