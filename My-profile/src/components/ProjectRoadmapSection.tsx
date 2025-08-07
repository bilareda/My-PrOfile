
import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Lightbulb, FileText, Palette, Code, TestTube, Rocket } from 'lucide-react';

const ProjectRoadmapSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const roadmapSteps = [
    {
      icon: Lightbulb,
      title: "Discovery & Research",
      description: "Understanding client needs, market research, and defining project scope",
      color: "from-yellow-400 to-orange-500",
      position: { x: 20, y: 10 }
    },
    {
      icon: FileText,
      title: "Planning & Strategy",
      description: "Creating wireframes, user journeys, and project timeline",
      color: "from-blue-400 to-cyan-500",
      position: { x: 70, y: 25 }
    },
    {
      icon: Palette,
      title: "Design & Prototyping",
      description: "Visual design, UI components, and interactive prototypes",
      color: "from-purple-400 to-pink-500",
      position: { x: 30, y: 40 }
    },
    {
      icon: Code,
      title: "Development",
      description: "Frontend implementation, responsive coding, and functionality",
      color: "from-green-400 to-emerald-500",
      position: { x: 80, y: 55 }
    },
    {
      icon: TestTube,
      title: "Testing & Refinement",
      description: "User testing, bug fixes, and performance optimization",
      color: "from-red-400 to-pink-500",
      position: { x: 25, y: 70 }
    },
    {
      icon: Rocket,
      title: "Launch & Support",
      description: "Deployment, monitoring, and ongoing maintenance",
      color: "from-indigo-400 to-purple-500",
      position: { x: 60, y: 85 }
    }
  ];

  const createSmoothPath = () => {
    let path = `M ${roadmapSteps[0].position.x}% ${roadmapSteps[0].position.y}%`;
    
    for (let i = 1; i < roadmapSteps.length; i++) {
      const prev = roadmapSteps[i - 1];
      const curr = roadmapSteps[i];
      
      const midX = (prev.position.x + curr.position.x) / 2;
      const midY = (prev.position.y + curr.position.y) / 2;
      
      path += ` Q ${midX}% ${midY}% ${curr.position.x}% ${curr.position.y}%`;
    }
    
    return path;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/20 via-background to-accent/10 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Project Journey
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From initial concept to final launch - here's how I transform ideas into exceptional digital experiences
            </p>
          </div>

          {/* Desktop Layout - Flowing Design */}
          <div className="hidden lg:block relative min-h-[800px]">
            {/* Animated Background Elements */}
            <div 
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background: `radial-gradient(circle at ${mousePosition.x * 0.1}% ${mousePosition.y * 0.1}%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)`
              }}
            />
            
            {/* Flowing Path SVG */}
            <svg 
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgb(139, 92, 246)" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <path
                d={createSmoothPath()}
                fill="none"
                stroke="url(#pathGradient)"
                strokeWidth="0.5"
                strokeDasharray="2,2"
                className="animate-pulse"
              />
            </svg>

            {/* Roadmap Steps */}
            {roadmapSteps.map((step, index) => {
              const IconComponent = step.icon;
              const isHovered = hoveredStep === index;
              
              return (
                <div
                  key={index}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
                  style={{
                    left: `${step.position.x}%`,
                    top: `${step.position.y}%`,
                    transform: `translate(-50%, -50%) ${isHovered ? 'scale(1.1)' : 'scale(1)'} ${
                      mousePosition.x > window.innerWidth / 2 ? 'translateX(5px)' : 'translateX(-5px)'
                    }`
                  }}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {/* Floating Background Circle */}
                  <div 
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${step.color} opacity-20 blur-xl transition-all duration-500`}
                    style={{
                      width: isHovered ? '120px' : '80px',
                      height: isHovered ? '120px' : '80px',
                      transform: 'translate(-50%, -50%)'
                    }}
                  />
                  
                  <Card className={`w-80 p-6 transition-all duration-500 border-2 backdrop-blur-sm ${
                    isHovered 
                      ? 'shadow-2xl border-primary/30 bg-card/90' 
                      : 'shadow-lg border-transparent bg-card/70 hover:bg-card/90'
                  }`}>
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg transition-all duration-300 ${
                        isHovered ? 'scale-110 shadow-xl' : ''
                      }`}>
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                        <div className="text-sm text-muted-foreground">Step {index + 1}</div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Progress indicator */}
                    <div className="mt-4">
                      <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${step.color} transition-all duration-1000 ease-out`}
                          style={{ width: isHovered ? '100%' : '60%' }}
                        />
                      </div>
                    </div>
                  </Card>
                  
                  {/* Step Number Badge */}
                  <div className={`absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white font-bold text-sm shadow-lg transition-all duration-300 ${
                    isHovered ? 'scale-125' : ''
                  }`}>
                    {index + 1}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile/Tablet Layout - Vertical */}
          <div className="lg:hidden space-y-6">
            {roadmapSteps.map((step, index) => {
              const IconComponent = step.icon;
              
              return (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                  <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-primary/20 backdrop-blur-sm bg-card/90">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-full bg-gradient-to-r ${step.color} shadow-lg flex-shrink-0`}>
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                          <span className="text-sm text-muted-foreground">({index + 1})</span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>
                        
                        {/* Progress bar for mobile */}
                        <div className="mt-3">
                          <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${step.color} transition-all duration-1000 ease-out`}
                              style={{ width: '70%' }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                  
                  {/* Connection line for mobile */}
                  {index < roadmapSteps.length - 1 && (
                    <div className="flex justify-center py-2">
                      <div className="w-0.5 h-8 bg-gradient-to-b from-primary/60 to-secondary/40 rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectRoadmapSection;
