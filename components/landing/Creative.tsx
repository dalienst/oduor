import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PenTool, BookOpen, Quote, FileText } from "lucide-react";
import Image from "next/image";

const Creative = () => {
  const writingTypes = [
    {
      icon: BookOpen,
      title: "Blog Posts",
      description:
        "Sharing insights on technology, travel experiences, and life lessons learned along the way.",
      topics: ["Tech Insights", "Travel Stories", "Life Reflections"],
    },
    {
      icon: Quote,
      title: "Quotes",
      description:
        "Capturing moments of inspiration and wisdom in concise, meaningful expressions.",
      topics: ["Motivation", "Wisdom", "Daily Inspiration"],
    },
    {
      icon: PenTool,
      title: "Poems",
      description:
        "Expressing emotions and experiences through the rhythm and beauty of verse.",
      topics: ["Nature", "Journey", "Human Connection"],
    },
    {
      icon: FileText,
      title: "Articles",
      description:
        "In-depth exploration of topics that matter, from technology trends to cultural observations.",
      topics: ["Industry Analysis", "Cultural Commentary", "Future Trends"],
    },
  ];

  return (
    <section className="py-20 px-6 bg-gradient-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Creative Expression
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Words have power. Through writing, I explore ideas, share
            experiences, and connect with others on a deeper level.
          </p>
        </div>

        {/* Hero Image Section */}
        <div className="mb-16">
          <Card className="overflow-hidden shadow-elegant border-0">
            <div className="relative h-64 md:h-80">
              <Image
                src="/creative.jpg"
                fill
                sizes="100vw"
                width={700}
                height={475}
                style={{ objectFit: "cover" }}
                alt="Creative workspace"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-creative/80 to-creative/60 flex items-center justify-center">
                <div className="text-center text-creative-foreground">
                  <PenTool className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-2">Words in Motion</h3>
                  <p className="text-lg opacity-90">
                    Crafting stories that resonate
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Writing Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {writingTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <Card
                key={index}
                className="shadow-soft hover:shadow-elegant transition-all duration-300 animate-slide-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-creative text-creative-foreground">
                      <Icon className="w-6 h-6" />
                    </div>
                    <CardTitle className="text-2xl text-foreground">
                      {type.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {type.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {type.topics.map((topic) => (
                      <Badge
                        key={topic}
                        variant="outline"
                        className="border-creative/30"
                      >
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Writing Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            Latest Writings
          </h3>
          <Card className="shadow-soft max-w-2xl mx-auto">
            <CardContent className="p-8">
              <blockquote className="text-lg italic text-muted-foreground mb-6 leading-relaxed">
                &quot;The journey of a thousand miles begins with a single step,
                but it&#39;s the stories we collect along the way that truly
                define the adventure.&quot;
              </blockquote>
              <p className="text-sm text-muted-foreground/70 mb-6">
                - From my latest travel reflection
              </p>
              <Button
                variant="outline"
                className="border-creative text-creative hover:bg-creative hover:text-creative-foreground"
              >
                Read My Writings
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Creative;
