import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const reviews = [
  {
    name: "Sarah Chen",
    role: "Digital Creator",
    avatar: "SC",
    review:
      "This editor completely changed my workflow. The character consistency is incredible - miles ahead of other tools!",
  },
  {
    name: "Marcus Rodriguez",
    role: "UGC Specialist",
    avatar: "MR",
    review:
      "Creating consistent AI influencers has never been easier. It maintains perfect face details across all edits!",
  },
  {
    name: "Emily Taylor",
    role: "Professional Editor",
    avatar: "ET",
    review: "One-shot editing is basically solved with this tool. The scene blending is so natural and realistic!",
  },
  {
    name: "David Kim",
    role: "Content Creator",
    avatar: "DK",
    review: "The speed and quality are unmatched. I can create professional edits in seconds instead of hours.",
  },
  {
    name: "Lisa Anderson",
    role: "Social Media Manager",
    avatar: "LA",
    review: "Perfect for creating engaging social content. The AI understands exactly what I want to achieve.",
  },
  {
    name: "James Wilson",
    role: "Marketing Director",
    avatar: "JW",
    review: "Our team productivity has skyrocketed. The consistency across brand materials is phenomenal.",
  },
]

export function Reviews() {
  return (
    <section className="bg-secondary/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="mb-4 text-balance text-3xl font-bold md:text-4xl lg:text-5xl">What Creators Are Saying</h2>
          <p className="text-balance text-lg text-muted-foreground leading-relaxed">
            Join thousands of satisfied creators transforming their images with AI
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 bg-primary/10">
                    <AvatarFallback className="text-primary font-semibold">{review.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{review.name}</div>
                    <div className="text-sm text-muted-foreground">{review.role}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed italic">"{review.review}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
