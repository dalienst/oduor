import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Building, Rocket } from "lucide-react";

const Professional = () => {
  const projects = [
    {
      title: "Sherehe Kenya Platform",
      description:
        "A comprehensive events management platform for organizers featuring ticketing, check-ins, and event analytics.",
      url: "www.sherehe.co.ke",
      tags: ["Events Management", "Ticketing", "Analytics", "SaaS"],
      status: "Live",
    },
  ];

  const company = {
    name: "Corban Technologies LTD",
    url: "www.corbantechnologies.org",
    description:
      "Innovative technology solutions company focused on building platforms that make a difference.",
  };

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Professional Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bridging the gap between innovative technology and real-world
            solutions through software engineering and machine learning
            expertise.
          </p>
        </div>

        {/* Company Section */}
        <div className="mb-16">
          <Card className="shadow-elegant border-0 bg-gradient-hero text-primary-foreground">
            <CardHeader className="text-center pb-8">
              <div className="flex justify-center mb-4">
                <Building className="w-12 h-12" />
              </div>
              <CardTitle className="text-3xl mb-4">{company.name}</CardTitle>
              <p className="text-lg text-primary-foreground/90">
                {company.description}
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <Button
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={() => window.open(`https://${company.url}`, "_blank")}
              >
                Visit Website <ExternalLink className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Skills Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-2xl text-tech">
                Software Engineering
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground mb-3">
                    Building scalable, maintainable software solutions using
                    modern technologies and best practices.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "TypeScript",
                      "Node.js",
                      "Python",
                      "Cloud Platforms",
                      "APIs",
                    ].map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-2xl text-creative">
                Machine Learning
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-muted-foreground mb-3">
                    Developing intelligent systems that learn and adapt, turning
                    data into actionable insights.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "TensorFlow",
                      "PyTorch",
                      "Scikit-learn",
                      "Data Analysis",
                      "AI Models",
                      "Deep Learning",
                    ].map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Project */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-center text-foreground">
            Featured Project
          </h3>
          {projects.map((project, index) => (
            <Card
              key={index}
              className="shadow-elegant hover:shadow-soft transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl text-foreground mb-2">
                      {project.title}
                    </CardTitle>
                    <Badge className="bg-tech text-tech-foreground">
                      <Rocket className="w-3 h-3 mr-1" />
                      {project.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 text-lg">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Button
                  className="bg-accent hover:bg-accent/90"
                  onClick={() =>
                    window.open(`https://${project.url}`, "_blank")
                  }
                >
                  View Platform <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Professional;
