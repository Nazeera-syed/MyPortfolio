import { useState } from "react";
import { cn } from "../lib/utils.js";


const skillGroups = [

  {
    title: "Frontend Development",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    title: "Backend Development",
    skills: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
    ],
  },
  {
    title: "WordPress & E-commerce",
    skills: [
      "WordPress",
      "WooCommerce",
      "Elementor",
    ],
  },
  {
    title: "Integrations",
    skills: [
      "Razorpay",
      "Stripe",
      "Firebase",
    ],
  },
  {
    title: "Tools & Deployment",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Render",
      "Hostinger",
    ],
  },
];

const SkillSection = () => {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Technical{" "}
            <span className="text-primary">Skills</span>
          </h2>

          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I use to build modern, responsive,
            and scalable web applications.
          </p>
        </div>

        {/* Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="
                bg-card
                p-6
                md:p-7
                rounded-xl
                shadow-xs
                card-hover
                border
                border-border/40
              "
            >
              {/* Group Title */}
              <h3 className="text-xl font-semibold mb-5 text-left">
                {group.title}
              </h3>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-4
                      py-2
                      rounded-full
                      text-sm
                      font-medium
                      bg-secondary/70
                      text-secondary-foreground
                      border
                      border-border/40
                      transition-all
                      duration-300
                      hover:bg-primary/10
                      hover:text-primary
                      hover:border-primary/40
                      hover:-translate-y-0.5
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Optional: Full-width last card */}
          <div
            className="
              bg-card
              p-6
              md:p-7
              rounded-xl
              shadow-xs
              card-hover
              border
              border-border/40
              md:col-span-2
            "
          >
            <h3 className="text-xl font-semibold mb-5 text-left">
              Development Approach
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Responsive Design",
                "REST API Development",
                "E-commerce Development",
                "UI/UX Implementation",
                "Performance Optimization",
                "SEO-Friendly Development",
              ].map((skill) => (
                <span
                  key={skill}
                  className="
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    font-medium
                    bg-secondary/70
                    text-secondary-foreground
                    border
                    border-border/40
                    transition-all
                    duration-300
                    hover:bg-primary/10
                    hover:text-primary
                    hover:border-primary/40
                    hover:-translate-y-0.5
                  "
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SkillSection;