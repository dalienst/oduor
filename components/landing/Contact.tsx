import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@yourname.com",
      description: "For professional inquiries and collaboration",
      color: "tech",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+254 XXX XXX XXX",
      description: "For urgent matters and direct communication",
      color: "accent",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Kenya",
      description: "Available for local and remote opportunities",
      color: "travel",
    },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: "#", color: "text-foreground" },
    { icon: Linkedin, label: "LinkedIn", href: "#", color: "text-primary" },
    { icon: MessageCircle, label: "Twitter", href: "#", color: "text-travel" },
  ];

  const services = [
    "Software Development",
    "Machine Learning Solutions",
    "Technical Consulting",
    "Chauffeur Services",
    "Event Bartending",
    "Content Writing",
    "Travel Photography",
  ];

  return (
    <section className="py-20 px-6 bg-gradient-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let&#39;s Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you&#39;re looking for technical expertise, creative
            collaboration, or just want to share a travel story, I&#39;d love to
            hear from you.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            let bgColor = "bg-tech";
            if (method.color === "accent") bgColor = "bg-accent";
            if (method.color === "travel") bgColor = "bg-travel";

            return (
              <Card
                key={index}
                className="shadow-soft hover:shadow-elegant transition-all duration-300 text-center animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 rounded-full ${bgColor} mx-auto mb-4 flex items-center justify-center`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground">
                    {method.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg font-semibold text-foreground mb-2">
                    {method.value}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {method.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center mb-16">
          <Card className="shadow-elegant max-w-2xl mx-auto bg-gradient-hero text-primary-foreground border-0">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold mb-4">Ready to Collaborate?</h3>
              <p className="text-lg text-primary-foreground/90 mb-8">
                I&#39;m always open to discussing new opportunities, sharing
                ideas, or simply having a conversation about technology, travel,
                or life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  onClick={() =>
                    (window.location.href = "mailto:hello@yourname.com")
                  }
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  View Resume
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Services & Social */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Available Services */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">
                Available Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {services.map((service, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className="text-sm py-2"
                  >
                    {service}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-2xl text-foreground">
                Find Me Online
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {socialLinks.map((link, index) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={index}
                      href={link.href}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                    >
                      <Icon className={`w-6 h-6 ${link.color}`} />
                      <span className="text-foreground font-medium">
                        {link.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
