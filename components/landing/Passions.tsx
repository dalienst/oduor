import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Truck, Coffee } from "lucide-react";
import Image from "next/image";

const Passions = () => {
  const sideHustles = [
    {
      icon: Truck,
      title: "Professional Chauffeur",
      description:
        "Providing premium driving services with a focus on safety, comfort, and reliability.",
    },
    {
      icon: Coffee,
      title: "Skilled Barman",
      description:
        "Crafting exceptional drinks and creating memorable experiences for guests.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Life Beyond Code
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From exploring new horizons to appreciating the engineering marvels
            on our roads, I find inspiration in the world around us.
          </p>
        </div>

        {/* Travel Section */}
        <div className="mb-16">
          <Card className="overflow-hidden shadow-elegant border-0">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full">
                <Image
                  src="/highlands.jpg"
                  alt="Travel scene"
                  fill
                  sizes="100vw"
                  width={700}
                  height={475}
                  style={{ objectFit: "cover" }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-travel/20" />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-8 h-8 text-travel" />
                  <h3 className="text-3xl font-bold text-foreground">
                    Travel Explorer
                  </h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Every destination tells a story. I seek out new cultures,
                  landscapes, and experiences that broaden my perspective and
                  fuel my creativity. From bustling cities to serene
                  countryside, each journey adds depth to my understanding of
                  the world.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Cultural Immersion",
                    "Photography",
                    "Local Cuisine",
                    "Adventure",
                    "Storytelling",
                  ].map((interest) => (
                    <Badge
                      key={interest}
                      className="bg-travel text-travel-foreground"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Scania Love Section */}
        <div className="mb-16">
          <Card className="overflow-hidden shadow-elegant border-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 flex flex-col justify-center order-2 md:order-1">
                <div className="flex items-center gap-3 mb-4">
                  <Truck className="w-8 h-8 text-accent" />
                  <h3 className="text-3xl font-bold text-foreground">
                    Scania Enthusiast
                  </h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  There&apos;s something magical about Scania trucks and buses -
                  their engineering excellence, reliability, and the way they
                  connect people and places. I appreciate the craftsmanship that
                  goes into these magnificent machines and the role they play in
                  keeping the world moving.
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Engineering Marvel",
                    "Swedish Design",
                    "Reliability",
                    "Transportation",
                    "Innovation",
                  ].map((aspect) => (
                    <Badge
                      key={aspect}
                      variant="outline"
                      className="border-accent text-accent"
                    >
                      {aspect}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="relative h-64 md:h-full order-1 md:order-2">
                <Image
                  src="/marcopolo.jpg"
                  fill
                  sizes="100vw"
                  width={700}
                  height={475}
                  style={{ objectFit: "cover" }}
                  alt="Scania truck"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-accent/10" />
              </div>
            </div>
          </Card>
        </div>

        {/* Side Hustles Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Side Ventures
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {sideHustles.map((hustle, index) => {
              const Icon = hustle.icon;
              return (
                <Card
                  key={index}
                  className="shadow-soft hover:shadow-elegant transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-accent text-accent-foreground">
                        <Icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-2xl text-foreground">
                        {hustle.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {hustle.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Passions;
