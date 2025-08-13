import React from "react";
import { Card, CardContent } from "../ui/card"; // Adjust path as needed
import { Heart, Globe, Zap, Shield } from "lucide-react";

const MissionSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Equality in Education",
      description: "Giving tier-2, tier-3 city students the same learning help as coaching toppers.",
    },
    {
      icon: Zap,
      title: "Instant Access",
      description: "Making doubt-solving as easy as taking a photo or typing a question.",
    },
    {
      icon: Globe,
      title: "Smart Learning",
      description: "Helping students understand concepts, not just memorize answers.",
    },
    {
      icon: Shield,
      title: "Reliable Support",
      description: "24/7 availability ensuring no student is left behind in their learning journey.",
    },
  ];

  return (
    <section id="mission" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Mission</span>
          </h2>
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-2xl md:text-3xl font-medium leading-relaxed text-muted-foreground italic">
              "To empower every student—regardless of background or location—with instant, 
              accurate, and personalized academic support using AI, so that no doubt is ever left unsolved."
            </blockquote>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {values.map((value, index) => (
            <Card key={index} className="group hover:shadow-medium transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-doubt p-3 rounded-full group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-doubt rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            This is not just an app. It's a commitment.
          </h3>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            We believe every student deserves access to quality education and support. 
            Our AI-powered platform breaks down barriers and makes learning accessible to all.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
