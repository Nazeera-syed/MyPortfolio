
import React from 'react';import { ArrowRight, ExternalLink, Github, GithubIcon } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Event Management Website",
    description: "A modern, elegant, and responsive event management website featuring services, portfolio, gallery, enquiry form, WhatsApp integration, and premium UI/UX.",
    image: "/projects/event.png",
    tags: ["React.js, Vite, Tailwind CSS, Framer Motion, Lucide React, JavaScript."],
    demoUrl: "https://event-management-website-beryl.vercel.app/",

  },
  {
    id: 2,
    title: "Premium RealEstate Builder Website",
    description: "Modern, responsive property website featuring property listings, detailed property showcases, advanced search, enquiry forms, and premium UI/UX.",
    image: "/projects/real estate.png",
    tags: ["React.js, Vite, Tailwind CSS, Framer Motion, Lucide React, JavaScript."],
    demoUrl: "https://real-estate-project-two-steel.vercel.app/",

  },
  {
    id: 3,
    title: "Ecommerce Store",
    description: "Built a complete, responsive WooCommerce e-commerce store with product listings, product categories, product detail pages, cart, checkout, payment integration, order management, and a user-friendly shopping experience.",
    image: "/projects/project0.png",
    tags: ["WordPress+WooCommerce","Elementor","RazorPay Integration"],
    demoUrl: "https://ecommerce1.nexgenweb.org/",

  },
  {
  id: 4,
    title: "Agency Website",
    description: "Built a modern, mobile-friendly agency website with WordPress, implementing SEO-ready structure, fast loading pages, and scalable content management.",
    image: "/projects/project4.png",
    tags: ["WordPress","Elementor"],
    demoUrl: "https://nexgenweb.org",
  },
  
  {
  id: 5,
    title: "Professional Gym Website",
    description:
      "Developed a modern, mobile-responsive gym website with a premium fitness-focused UI, featuring WhatsApp integration, enquiry form, call button, Google Maps, photo gallery, trainer and equipment showcases, and membership packages.",
    image: "/projects/gym.png",
    tags: ["React","Node.js","WhatsApp Integration","EnquiryForm","Call Button","Google Maps Intergeration"],
    demoUrl: "https://gym-website-omega-eight.vercel.app/",
    githubUrl: "https://github.com/Nazeera-syed/elearning--frontend",
  },
  {
    id: 6,
    title: "E-Learning Platform",
    description:
      "An online learning platform with live classes, course management, and student dashboards built using React",
    image: "/projects/project2.png",
    tags: ["React", "Bootstrap", "Node.js","Razorpay Payment Gateway"],
    demoUrl: "https://elearning-frontend1.vercel.app",
    githubUrl: "https://github.com/Nazeera-syed/elearning--frontend",
  },
  {
    id: 7,
    title: "Blinkit Clone",
    description: "A grocery delivery web app inspired by Blinkit, built using the MERN stack with Stripe payment integration.",
    image: "/projects/project1.png",
    tags: ["React", "TailwindCSS", "Firebase","Node.js"],
    demoUrl: "https://blinkeit.vercel.app",
    githubUrl: "https://github.com/Nazeera-syed/blinkeit",
  }
  
 
];

const ProjectSection = () => {
  return (
     <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was carefully
          crafted with attention to detail, performance, and user experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <GithubIcon size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Nazeera-syed"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectSection;
