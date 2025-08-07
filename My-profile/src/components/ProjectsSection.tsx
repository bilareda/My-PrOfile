
import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Mushaf Alam Project",
      description: "Led the design and development of this comprehensive Islamic educational project, creating user-friendly interfaces for digital Quran study tools and educational materials.",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      category: "UI/UX Design • Educational Technology",
      featured: true
    },
    {
      title: "Islamic Book Series",
      description: "Designed curricula and visual materials for various Islamic book series, ensuring consistent branding and user experience across multiple educational resources.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      category: "Graphic Design • Publishing",
      featured: false
    },
    {
      title: "Corporate Design Systems",
      description: "Developed comprehensive design systems for Saudi companies and Arab world organizations, establishing consistent visual languages and user interface guidelines.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      category: "Design Systems • Branding",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-secondary/20 via-background to-accent/10">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A showcase of my most impactful work in UI/UX design, 
              from educational technology to comprehensive design systems.
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className={`overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 animate-fade-in ${
                  project.featured ? 'border-primary/20 shadow-lg' : ''
                }`}
                style={{ animationDelay: `${0.2 + index * 0.2}s` }}
              >
                <div className={`grid ${project.featured ? 'lg:grid-cols-5' : 'md:grid-cols-3'} gap-0`}>
                  <div className={`${project.featured ? 'lg:col-span-2' : 'md:col-span-1'} relative overflow-hidden group`}>
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {project.featured && (
                      <div className="absolute top-4 left-4 animate-pulse">
                        <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>
                  <div className={`${project.featured ? 'lg:col-span-3' : 'md:col-span-2'} p-8 flex flex-col justify-center`}>
                    <div className="mb-3">
                      <span className="text-sm text-muted-foreground font-medium">
                        {project.category}
                      </span>
                    </div>
                    <h3 className={`${project.featured ? 'text-3xl' : 'text-2xl'} font-bold text-foreground mb-4 hover:text-primary transition-colors duration-200`}>
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex gap-3">
                      <Button variant="default" size="sm" className="hover:scale-105 transition-transform duration-200">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="hover:scale-105 transition-transform duration-200">
                        Live Demo
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
