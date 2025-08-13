import { Button } from "../ui/button";
import { Play, BookOpen, Users, Clock } from "lucide-react";
import heroImage from "../../assets/heroImage.png";

export const HeroSection = ({ onGetStarted }) => {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-soft opacity-50"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Never Let a{" "}
                <span className="text-gradient">Doubt</span>{" "}
                Go Unanswered Again
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Get instant, accurate, and personalized academic support with AI. 
                Upload images, ask questions, and master any subject 24/7.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-6">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <BookOpen className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-secondary">50K+</div>
                <div className="text-sm text-muted-foreground">Doubts Solved</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
                <div className="text-2xl font-bold text-accent">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                onClick={onGetStarted}
                className="animate-glow"
              >
                Start Learning Now
              </Button>
              <Button variant="outline" className="group">
                <Play className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            {/* Social proof */}
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Trusted by students from</span>
              <div className="flex space-x-4 font-medium">
                <span>JEE</span>
                <span>•</span>
                <span>NEET</span>
                <span>•</span>
                <span>CBSE</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-strong">
              <img 
                src={heroImage} 
                alt="Students learning with DoubtSolver"
                className="w-full h-auto animate-float"
              />
              <div className="absolute inset-0 bg-gradient-doubt opacity-10"></div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-white p-3 rounded-full shadow-medium animate-float">
              <BookOpen className="h-6 w-6" />
            </div>
            <div
              className="absolute -bottom-4 -left-4 bg-secondary text-white p-3 rounded-full shadow-medium animate-float"
              style={{ animationDelay: "1s" }}
            >
              <Users className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default HeroSection;