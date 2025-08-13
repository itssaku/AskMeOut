import { useState } from "react";
import Navbar from "../components/landing/Navbar";
import HeroSection from "../components/landing/HeroSection";
import AboutSection from "../components/landing/AboutSection";
import MissionSection from "../components/landing/MissionSection";
import ContactSection from "../components/landing/ContactSection";
import AuthModal from "../components/auth/AuthModal";

//<AuthModal /> is a modal dialog component (a popup window) that appears when the user clicks a "Get Started" button (probably in Navbar or HeroSection).

export default function Landing() {
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  //similar :const [count,setCount]=useState(0);

  const handleGetStarted = () => {
    setIsAuthModalOpen(true);
  };

  const handleAuthSuccess = () => {
    window.location.href = "/dashboard";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onGetStarted={handleGetStarted} />
      <main>
        <HeroSection onGetStarted={handleGetStarted} />
        <AboutSection />
        <MissionSection />
        <ContactSection />
      </main>

      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-xl font-bold text-gradient">DoubtSolver</span>
              </div>
              <p className="text-muted-foreground">
                Empowering students with AI-powered learning solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>About Us</p>
                <p>Features</p>
                <p>Pricing</p>
                <p>Support</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>support@doubtsolver.com</p>
                <p>+91 99999 88888</p>
                <p>Bangalore, India</p>
              </div>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 DoubtSolver. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}
