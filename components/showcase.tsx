import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with optimized neural engine",
    image: "/majestic-mountain-sunset.png",
    badge: "AI Speed",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using advanced AI",
    image: "/beautiful-japanese-zen-garden.jpg",
    badge: "AI Speed",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Photorealistic results delivered at lightning speed",
    image: "/tropical-beach-paradise-with-palm-trees.jpg",
    badge: "AI Speed",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with AI technology",
    image: "/northern-lights-aurora-borealis-over-mountains.jpg",
    badge: "AI Speed",
  },
]

export function Showcase() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Lightning-Fast AI Creations</h2>
          <p className="text-balance text-lg text-muted-foreground leading-relaxed">
            See what our AI generates in milliseconds. Real examples from real users.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {showcaseItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden border-2 hover:border-primary/50 transition-all hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{item.badge}</Badge>
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="gap-2">
            Experience the power yourself
          </Button>
        </div>
      </div>
    </section>
  )
}
