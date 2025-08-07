
import React from 'react';
import { Card } from '@/components/ui/card';

const AboutSection = () => {
  const skills = [
    { category: "Design", items: ["UI Design", "UX Design", "Graphic Design"] },
    { category: "Tools", items: ["Figma", "Adobe XD", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign"] },
    { category: "Languages", items: ["Arabic (Native)", "English (Beginner)"] },
    { category: "Soft Skills", items: ["Notion", "AI Tools", "HTML", "CSS", "Adobe Audition", "Adobe After Effects"] }
  ];

  return (
    <section id="about" className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A passionate UI/UX Designer with a journey from graphic design to design leadership, 
              focused on creating meaningful digital experiences.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Professional Summary</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                As a UI/UX Designer, I bring extensive experience in designing and managing complex projects. 
                I am dedicated to leveraging my skills and expertise to create innovative user experiences 
                and interactive interfaces that effectively meet user needs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My goal is to lead design teams in executing comprehensive creative visions that align with 
                company objectives, focusing on delivering high-quality design solutions that enhance customer 
                satisfaction and contribute to the sustainable success of projects.
              </p>
            </div>
            <div className="space-y-6 animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 border-2 border-transparent hover:border-primary/20">
                <h4 className="text-lg font-semibold text-foreground mb-3">Current Role</h4>
                <p className="text-muted-foreground">Design Lead, UI/UX Designer at Eaalim Institute</p>
                <p className="text-sm text-muted-foreground mt-2">01/2022 - In progress</p>
              </Card>
              <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 border-2 border-transparent hover:border-secondary/20">
                <h4 className="text-lg font-semibold text-foreground mb-3">Key Achievement</h4>
                <p className="text-muted-foreground">
                  Led the successful completion of the Mushaf Alam project and contributed to various 
                  Islamic book series curricula.
                </p>
              </Card>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in border-2 border-transparent hover:border-accent/20"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <h4 className="text-lg font-semibold text-foreground mb-4">{skillGroup.category}</h4>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
                      {skill}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
