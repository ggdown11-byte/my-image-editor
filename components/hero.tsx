"use client"

import { Button } from "@/components/ui/button"
import { Upload, Sparkles } from "lucide-react"
import { BananaIcon } from "@/components/banana-icon"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-32">
      {/* Decorative banana elements */}
      <div className="absolute right-10 top-10 rotate-12 opacity-20">
        <BananaIcon className="h-24 w-24 text-primary" />
      </div>
      <div className="absolute left-10 bottom-20 -rotate-45 opacity-10">
        <BananaIcon className="h-32 w-32 text-primary" />
      </div>
      <div className="absolute right-1/4 top-1/3 rotate-90 opacity-15">
        <BananaIcon className="h-20 w-20 text-primary" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-foreground">
            <BananaIcon className="h-4 w-4 text-primary" />
            <span>The AI model that delivers stunning results</span>
          </div>

          {/* Main heading */}
          <h1 className="mb-6 text-balance text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Transform Images with <span className="text-primary">AI Magic</span>
          </h1>

          <p className="mb-10 text-balance text-lg text-muted-foreground md:text-xl leading-relaxed">
            Transform any image with simple text prompts. Experience advanced AI-powered editing with consistent
            character preservation and natural scene blending.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/editor">
              <Button size="lg" className="gap-2 text-base">
                <Upload className="h-5 w-5" />
                Start Editing
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent">
              <Sparkles className="h-5 w-5" />
              View Examples
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
