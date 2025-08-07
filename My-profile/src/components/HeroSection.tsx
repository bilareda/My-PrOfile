
import React from 'react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-secondary/30 py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto text-center">
          {/* Professional Image at the top */}
          <div className="mb-12 flex justify-center animate-scale-in">
            <div className="relative">
              {/* Gradient Background Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/30 to-accent/20 rounded-full blur-3xl scale-110 animate-pulse"></div>
              
              {/* Main Image Container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl hover:scale-105 transition-all duration-500 hover:shadow-3xl">
                {/* Professional placeholder with gradient overlay */}
                <div className="w-full h-full bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                      <span className="text-2xl md:text-3xl font-bold text-primary-foreground">BR</span>
                    </div>
                    <p className="text-muted-foreground font-medium text-sm md:text-base">Professional Photo</p>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-primary rounded-full animate-ping"></div>
                <div className="absolute bottom-8 left-6 w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
                <div className="absolute top-1/3 left-4 w-1.5 h-1.5 bg-accent rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 md:w-20 md:h-20 border-2 border-primary/30 rounded-full animate-spin" style={{ animationDuration: '20s' }}></div>
              <div className="absolute -bottom-6 -left-6 w-12 h-12 md:w-16 md:h-16 border-2 border-secondary/40 rounded-full animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
            </div>
          </div>

          {/* Text Content centered */}
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Bilal Reda
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-light">
              Design Lead, UI/UX Designer
            </p>
            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              I bring extensive experience in designing and managing complex projects. 
              Dedicated to leveraging my skills and expertise to create innovative user experiences 
              and interactive interfaces that effectively meet user needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="px-8 py-3 text-lg hover:scale-105 transition-transform duration-200"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 py-3 text-lg hover:scale-105 transition-transform duration-200"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
