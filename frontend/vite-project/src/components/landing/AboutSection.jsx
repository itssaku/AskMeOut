import { Card, CardContent } from "../ui/card";
import { Camera, Mic, Brain, Clock, Target, Users } from "lucide-react";

 const AboutSection = () => {
  const features = [
    {
      icon: Camera,
      title: "Image Upload",
      description:
        "Upload photos of questions and get instant solutions with step-by-step explanations.",
    },
    {
      icon: Mic,
      title: "Voice Input",
      description:
        "Ask questions using voice commands for a hands-free learning experience.",
    },
    {
      icon: Brain,
      title: "AI-Powered",
      description:
        "Advanced AI understands context and provides personalized learning paths.",
    },
    {
      icon: Clock,
      title: "24/7 Available",
      description:
        "Get help anytime, anywhere. No waiting for tutors or scheduled sessions.",
    },
    {
      icon: Target,
      title: "Subject Focus",
      description:
        "Specialized support for Physics, Chemistry, Mathematics, and Biology.",
    },
    {
      icon: Users,
      title: "Progress Tracking",
      description:
        "Track your learning journey with detailed analytics and insights.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-soft">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            What is <span className="text-gradient">DoubtSolver</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            DoubtSolver is an AI-powered learning platform designed specifically for JEE,
            NEET, and CBSE students. We provide instant, accurate solutions to academic
            doubts with detailed explanations and personalized guidance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="bg-gradient-doubt p-3 rounded-full mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card rounded-2xl p-8 shadow-soft">
            <h3 className="text-2xl font-bold mb-4">Perfect for</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">JEE</div>
                <p className="text-muted-foreground">
                  Joint Entrance Examination preparation with advanced problem-solving
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary mb-2">NEET</div>
                <p className="text-muted-foreground">
                  Medical entrance exam support with biology and chemistry focus
                </p>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">CBSE</div>
                <p className="text-muted-foreground">
                  Complete board exam preparation across all subjects
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default AboutSection;

