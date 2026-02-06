
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Users, History, Gem, Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function About() {
  const officeImage = PlaceHolderImages.find(img => img.id === "about-office")!;
  const teamImage = PlaceHolderImages.find(img => img.id === "team-meeting")!;

  const values = [
    {
      title: "Integrity",
      desc: "We build trust through transparent actions and unwavering ethical standards.",
      icon: ShieldCheck,
    },
    {
      title: "Excellence",
      desc: "Our commitment to perfection is reflected in every pixel and line of code.",
      icon: Gem,
    },
    {
      title: "Stability",
      desc: "We provide solid foundations for digital growth that withstand the test of time.",
      icon: Star,
    }
  ];

  function ShieldCheck({ className }: { className?: string }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-gold font-bold uppercase tracking-widest text-sm">Our Legacy</h2>
          <h3 className="text-4xl md:text-5xl font-headline font-bold text-primary">Rooted in Luxury, Built for the Future</h3>
          <p className="text-muted-foreground text-lg">
            Since our inception, Genesis Digital Pearl has been the silent architect behind the most sophisticated digital ecosystems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <History className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">Our History</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Founded in 2018, we began with a simple vision: to bring the meticulous attention to detail found in fine pearl harvesting to the world of enterprise software. What started as a small boutique consultancy has evolved into a global leader in premium digital solutions.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Users className="text-primary w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-primary mb-2">The Elite Team</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Our team consists of senior architects, award-winning designers, and strategic thinkers who share a common passion for excellence. We don't just build products; we cultivate relationships and drive sustainable innovation.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-6 -right-6 w-3/4 h-3/4 border-2 border-secondary/30 rounded-2xl z-0" />
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
              <Image
                src={officeImage.imageUrl}
                alt={officeImage.description}
                fill
                className="object-cover"
                data-ai-hint={officeImage.imageHint}
              />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <Card key={i} className="bg-background/50 border-none shadow-sm hover:shadow-md transition-shadow group">
              <CardContent className="p-8 space-y-4">
                <value.icon className="w-10 h-10 text-secondary transition-transform group-hover:scale-110" />
                <h4 className="text-xl font-bold text-primary">{value.title}</h4>
                <p className="text-muted-foreground">{value.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
