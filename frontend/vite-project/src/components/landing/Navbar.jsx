import { useState } from "react";
import { Button } from "../ui/button";
import { Brain, Menu, X } from "lucide-react";

//lucide-react is a popular React icon library that provides a large set of beautiful, open-source SVG icons. It’s a modern alternative to libraries like Feather Icons or Heroicons.

export const Navbar = ({ onGetStarted }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /*
  A mobile menu is a navigation menu specifically designed for small screen devices like smartphones and tablets.
   
  On mobile devices, there's limited screen space, so instead of displaying navigation links horizontally like on desktop, a mobile menu typically:

Is hidden by default

Can be toggled open or closed by tapping a hamburger icon (☰)

Slides down or overlays when opened

Displays navigation links in a vertical stack


  */


//scrolling a particular section

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });  //If the element exists, this line scrolls the page to that element.(smoothly )
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-gradient" />
            <span className="text-xl font-bold text-gradient">DoubtSolver</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('mission')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Motivation
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
            <Button variant="gradient" onClick={onGetStarted}>
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('mission')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Motivation
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-foreground hover:text-primary transition-colors"
              >
                Contact
              </button>
              <Button variant="gradient" onClick={onGetStarted} className="w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
