
import React from 'react';
import { Card } from '@/components/ui/card';

const InterestsSection = () => {
  const interests = [
    {
      title: "Design Innovation",
      description: "Exploring cutting-edge design trends, experimenting with new design tools, and staying current with the latest UI/UX methodologies.",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Technology & AI",
      description: "Passionate about integrating AI tools into design workflows and exploring how technology can enhance user experiences.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Nature & Photography",
      description: "Finding inspiration in natural landscapes and capturing moments that influence my design perspective and creative thinking.",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Cultural Heritage",
      description: "Deeply interested in preserving and modernizing Islamic cultural heritage through thoughtful design and digital experiences.",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Interests & Passions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Beyond design, I'm driven by curiosity and a passion for continuous learning, 
              drawing inspiration from technology, nature, and cultural heritage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {interests.map((interest, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-3 animate-fade-in border-2 border-transparent hover:border-primary/20"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={interest.image} 
                    alt={interest.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-all duration-300" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:scale-105 transition-transform duration-200">
                      {interest.title}
                    </h3>
                  </div>
                  {/* Decorative floating element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/60 rounded-full animate-pulse"></div>
                </div>
                <div className="p-6 group-hover:bg-secondary/10 transition-colors duration-300">
                  <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-200">
                    {interest.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InterestsSection;
