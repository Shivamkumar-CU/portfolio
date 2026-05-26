import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Aspiring Software Engineer & Full Stack Developer
            </h3>

            <p className="text-muted-foreground">
              I am a Computer Science Engineering student at Chandigarh
              University with a strong foundation in Data Structures &
              Algorithms, Object-Oriented Programming, DBMS, Operating Systems
              and Web Development.
            </p>

            <p className="text-muted-foreground">
              I enjoy solving complex problems, building responsive web
              applications and continuously improving my development skills.
              Currently, I am focused on strengthening my DSA knowledge and
              Full Stack Development expertise.
            </p>

            <p className="text-muted-foreground">
              My goal is to contribute to impactful software products while
              growing as a Software Engineer through challenging projects and
              real-world problem solving.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="/Shivam_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Side Cards */}
          <div className="grid grid-cols-1 gap-6">
            {/* Card 1 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Full Stack Development
                  </h4>

                  <p className="text-muted-foreground">
                    Building responsive and scalable web applications using
                    HTML, CSS, JavaScript, React and MySQL.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Data Structures & Algorithms
                  </h4>

                  <p className="text-muted-foreground">
                    Regularly practicing coding problems to improve
                    problem-solving skills, optimization techniques and coding
                    efficiency.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Core Computer Science
                  </h4>

                  <p className="text-muted-foreground">
                    Strong understanding of OOPs, DBMS, Operating Systems and
                    Computer Networks with practical implementation knowledge.
                  </p>
                </div>
              </div>
            </div>
          </div>
          {/* End Cards */}
        </div>
      </div>
    </section>
  );
};