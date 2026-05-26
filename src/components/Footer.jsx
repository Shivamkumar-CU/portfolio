import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-10 px-4 bg-card border-t border-border">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold">
            <span className="text-foreground">Shivam</span>
            <span className="text-primary">.dev</span>
          </h3>

          <p className="text-sm text-muted-foreground mt-2">
            Aspiring Software Engineer • Full Stack Developer • Problem Solver
          </p>

          <p className="text-sm text-muted-foreground mt-2">
            © {new Date().getFullYear()} Shivam Kumar. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex items-center justify-center gap-8 font-medium">
          <a
            href="https://github.com/Shivamkumar-CU"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-300"
          >
            GitHub
          </a>

          <a
            href="https://leetcode.com/u/shivammm_cu/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors duration-300"
          >
            LeetCode
          </a>
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <p className="text-sm text-muted-foreground text-center md:text-right">
            Building efficient software solutions through code and creativity.
          </p>

          <a
            href="#hero"
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors duration-300"
            aria-label="Back to Top"
          >
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};