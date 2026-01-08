import { BananaIcon } from "@/components/banana-icon"

export function Footer() {
  return (
    <footer className="border-t bg-secondary/30 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <BananaIcon className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">AI Image Editor</span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Examples
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              FAQ
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>

          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 AI Image Editor. Transform your images with AI magic.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
