"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const aspects = [
    {
      title: "Tech Professional",
      description: "Software Engineer & ML Engineer crafting innovative solutions",
      color: "tech"
    },
    {
      title: "World Explorer", 
      description: "Passionate traveler discovering cultures and landscapes",
      color: "travel"
    },
    {
      title: "Creative Writer",
      description: "Sharing thoughts through blogs, quotes, poems, and articles",
      color: "creative"
    },
    {
      title: "Entrepreneur",
      description: "Founder of Corban Technologies, building impactful platforms",
      color: "accent"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gradient-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            More Than Just Code
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I believe life is multifaceted, and so am I. From building cutting-edge software 
            to exploring new destinations, from writing heartfelt pieces to driving through 
            scenic routes - I embrace every passion with dedication.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {aspects.map((aspect, index) => {
            let bgColor = "bg-tech";
            if (aspect.color === "travel") bgColor = "bg-travel";
            if (aspect.color === "creative") bgColor = "bg-creative";
            if (aspect.color === "accent") bgColor = "bg-accent";
            
            return (
              <Card key={index} className="shadow-soft hover:shadow-elegant transition-all duration-300 animate-slide-in border-0" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 rounded-full ${bgColor} mx-auto mb-4 flex items-center justify-center`}>
                    <div className="w-8 h-8 bg-white/20 rounded-full" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {aspect.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {aspect.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-semibold text-foreground mb-6">
            When I&#39;m Not Coding...
          </h3>
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {[
              "Exploring new destinations", "Writing blog posts", "Driving Scania trucks", 
              "Bartending", "Chauffeuring", "Reading travel guides", "Photography",
              "Meeting new people", "Discovering local cuisines", "Planning adventures"
            ].map((activity, index) => (
              <Badge key={index} variant="secondary" className="text-sm py-2 px-4">
                {activity}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;