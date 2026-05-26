import { ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Lost & Found Website",
    description:
      "A full-stack platform that helps users report, search and recover lost items digitally. Includes location tracking, item details management and Google Maps integration.",
    image: "/projects/project1.png",
    tags: ["React", "MySQL", "Google Maps API", "Full Stack"],
  },
  {
    id: 2,
    title: "Focus Flow (Pomodoro Timer)",
    description:
      "A productivity-focused Pomodoro timer with configurable work-break cycles, start, pause and reset functionality to improve focus and time management.",
    image: "/projects/project2.png",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 3,
    title: "Product Catalogue Website",
    description:
      "Responsive product catalogue website featuring categorized products, reusable product cards, pricing information and mobile-friendly design.",
    image: "/projects/project3.png",
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Projects built while learning Full Stack Development, Data Structures
          & Algorithms, and modern web technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-xl overflow-hidden border border-border shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-5">
                  {project.description}
                </p>

                <div className="mt-4">
                  <span className="text-sm text-primary font-medium">
                    Personal Project
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Shivamkumar-CU"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
          >
            Visit My GitHub
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};