import { ExternalLinkIcon, GithubIcon } from "lucide-react";

import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Section } from "../ui/section";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A modern e-commerce solution built with Next.js, featuring advanced product management, secure payments, and analytics dashboard.",
    image: "/api/placeholder/600/400",
    category: "Web Development",
    technologies: ["Next.js", "TypeScript", "Stripe", "Supabase"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    title: "SaaS Dashboard",
    description: "Comprehensive business dashboard with real-time analytics, user management, and customizable reporting features.",
    image: "/api/placeholder/600/400",
    category: "Web Application",
    technologies: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
    featured: true
  },
  {
    title: "Mobile Banking App",
    description: "Cross-platform mobile banking application with biometric authentication, real-time transactions, and investment tracking.",
    image: "/api/placeholder/600/400",
    category: "Mobile Development",
    technologies: ["React Native", "Firebase", "Redux", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    title: "Restaurant Website",
    description: "Beautiful restaurant website with online ordering, table reservations, and menu management system.",
    image: "/api/placeholder/600/400",
    category: "Web Design",
    technologies: ["Next.js", "Tailwind CSS", "Sanity CMS", "Vercel"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    title: "AI-Powered Analytics",
    description: "Intelligent analytics platform that uses machine learning to provide predictive insights and automated reporting.",
    image: "/api/placeholder/600/400",
    category: "AI/ML",
    technologies: ["Python", "TensorFlow", "React", "FastAPI"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  },
  {
    title: "Corporate Website",
    description: "Professional corporate website with content management system, multi-language support, and SEO optimization.",
    image: "/api/placeholder/600/400",
    category: "Web Development",
    technologies: ["WordPress", "PHP", "MySQL", "Elementor"],
    liveUrl: "#",
    githubUrl: "#",
    featured: false
  }
];

export default function Portfolio() {
  return (
    <Section className="py-24" id="portfolio">
      <div className="max-w-container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4 sm:text-4xl md:text-5xl">
            Our Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our portfolio of successful projects that demonstrate our expertise and creativity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className={`group relative overflow-hidden rounded-xl border border-border/50 bg-card/50 hover:bg-card hover:border-border transition-all duration-300 hover:shadow-lg ${
                project.featured ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              {project.featured && (
                <Badge className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground">
                  Featured
                </Badge>
              )}
              
              <div className="aspect-video overflow-hidden">
                <div 
                  className="w-full h-full bg-gradient-to-br from-muted to-muted/50 group-hover:scale-105 transition-transform duration-300"
                  style={{ backgroundImage: `url(${project.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                />
              </div>
              
              <div className="p-6">
                <div className="mb-3">
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={project.liveUrl} className="flex items-center gap-2">
                      <ExternalLinkIcon className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                  <Button size="sm" variant="ghost" asChild>
                    <a href={project.githubUrl} className="flex items-center gap-2">
                      <GithubIcon className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">
              Start Your Project
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}
