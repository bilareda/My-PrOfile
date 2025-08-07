
import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Linkedin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-secondary/20 via-background to-accent/10">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Let's Work Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to create something amazing? I'm always excited to discuss new projects 
              and opportunities. Let's bring your vision to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in border-2 border-transparent hover:border-primary/20" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors duration-200">
                    <Mail className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email</h3>
                    <p className="text-muted-foreground">Let's discuss your project</p>
                  </div>
                </div>
                <a 
                  href="mailto:bilalredaabdelahouzy@gmail.com"
                  className="text-primary hover:text-primary/80 hover:underline block transition-all duration-200"
                >
                  bilalredaabdelahouzy@gmail.com
                </a>
              </Card>

              <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fade-in border-2 border-transparent hover:border-secondary/20" style={{ animationDelay: '0.4s' }}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors duration-200">
                    <Linkedin className="text-primary" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">LinkedIn</h3>
                    <p className="text-muted-foreground">Connect professionally</p>
                  </div>
                </div>
                <a 
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 hover:underline block transition-all duration-200"
                >
                  View Profile
                </a>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="p-8 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] animate-fade-in border-2 border-transparent hover:border-accent/20" style={{ animationDelay: '0.6s' }}>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Name *
                      </label>
                      <Input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full transition-all duration-200 focus:scale-[1.02] hover:shadow-md"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full transition-all duration-200 focus:scale-[1.02] hover:shadow-md"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full transition-all duration-200 focus:scale-[1.02] hover:shadow-md"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full hover:scale-105 transition-all duration-200 hover:shadow-lg"
                  >
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
