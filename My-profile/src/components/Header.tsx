
import React from 'react';
import { Linkedin, Mail, Moon, Sun } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

const Header = () => {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-[30px] py-[15px]">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold text-foreground">
            Bilal Reda
          </div>
          <div className="flex items-center space-x-6">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
              About
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
              Projects
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors duration-200">
              Contact
            </a>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 p-2 rounded-lg bg-secondary">
                <Sun size={16} className={isDark ? 'text-muted-foreground' : 'text-foreground'} />
                <Switch 
                  checked={isDark} 
                  onCheckedChange={setIsDark}
                  className="data-[state=checked]:bg-primary"
                />
                <Moon size={16} className={isDark ? 'text-foreground' : 'text-muted-foreground'} />
              </div>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors duration-200">
                <Linkedin size={18} />
              </a>
              <a href="mailto:bilalredaabdelahouzy@gmail.com" className="p-2 rounded-lg bg-secondary hover:bg-accent transition-colors duration-200">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
