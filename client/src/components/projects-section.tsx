import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveDemo?: string;
  github?: string;
  colorScheme: "primary" | "secondary" | "accent";
}

function ProjectCard({ title, description, image, technologies, liveDemo, github, colorScheme }: ProjectProps) {
  const getColorClasses = (scheme: string) => {
    switch (scheme) {
      case "primary":
        return "bg-primary/10 text-primary";
      case "secondary":
        return "bg-secondary/10 text-secondary";
      case "accent":
        return "bg-accent/10 text-accent";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
      <img 
        src={image}
        alt={title}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech) => (
            <span 
              key={tech}
              className={`px-3 py-1 rounded-full text-sm font-medium ${getColorClasses(colorScheme)}`}
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex space-x-4">
          {liveDemo && (
            <Button 
              variant="link" 
              className="text-primary hover:text-blue-700 font-medium p-0"
              data-testid={`button-demo-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Live Demo
            </Button>
          )}
          {github && (
            <Button 
              variant="link" 
              className="text-gray-600 hover:text-gray-800 font-medium p-0"
              data-testid={`button-github-${title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const projects: ProjectProps[] = [
    {
      title: "Hostel Link Platform",
      description: "Responsive web application enabling students to search for PG accommodations with interactive 3D room models and virtual tour functionality to enhance user experience.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["HTML", "CSS", "JavaScript", "Spring Boot", "MySQL"],
      liveDemo: "#",
      github: "#",
      colorScheme: "primary"
    },
    {
      title: "E-commerce Mobile App",
      description: "Cross-platform e-commerce application focused on optimizing clothing shopping workflows, ensuring compatibility across Android and web platforms.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Flutter", "Dart", "JavaScript", "MySQL"],
      liveDemo: "#",
      github: "#",
      colorScheme: "secondary"
    },
    {
      title: "Interactive Quiz Game",
      description: "Java-based quiz game with MySQL database integration, featuring score tracking, randomized question selection, and real-time feedback system.",
      image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Core Java", "MySQL", "Swing UI"],
      liveDemo: "#",
      github: "#",
      colorScheme: "accent"
    },
    {
      title: "Tourism Website",
      description: "Responsive tourism website showcasing destinations with an interactive user interface, featuring smooth animations and mobile-optimized design.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive"],
      liveDemo: "#",
      github: "#",
      colorScheme: "primary"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600">Some of my recent work and side projects</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
