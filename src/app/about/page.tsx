import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "About Us | NewsPortal",
  description: "Learn more about our mission, values, and the news we deliver.",
}

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 space-y-10">
      
      {/* Hero */}
      <div className="space-y-4">
        <Badge variant="secondary">About Us</Badge>
        <h1 className="text-4xl font-bold tracking-tight">
          Trusted News, Delivered Clearly
        </h1>
        <p className="text-muted-foreground text-lg">
          NewsPortal is a modern digital news platform focused on accuracy,
          clarity, and responsible journalism.
        </p>
      </div>

      <Separator />

      {/* Mission */}
      <Card>
        <CardHeader>
          <CardTitle>🎯 Our Mission</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground leading-relaxed">
          Our mission is to provide fast, reliable, and unbiased news to help
          people understand what’s happening around them — locally and globally.
          We believe informed people make better decisions.
        </CardContent>
      </Card>

      {/* What We Cover */}
      <Card>
        <CardHeader>
          <CardTitle>📰 What We Cover</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-muted-foreground">
            <li>• Breaking & National News</li>
            <li>• Technology & Innovation</li>
            <li>• Business & Economy</li>
            <li>• Sports & Entertainment</li>
            <li>• International Affairs</li>
            <li>• Opinions & Analysis</li>
          </ul>
        </CardContent>
      </Card>

      {/* Values */}
      <Card>
        <CardHeader>
          <CardTitle>💡 Our Values</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <Value title="Accuracy" desc="Verified sources & fact-based reporting." />
          <Value title="Neutrality" desc="No hidden agenda, no manipulation." />
          <Value title="Transparency" desc="Clear sources and honest corrections." />
        </CardContent>
      </Card>

      {/* Footer CTA */}
      <Card className="bg-muted">
        <CardContent className="py-8 text-center space-y-2">
          <h3 className="text-xl font-semibold">Stay Informed. Stay Ahead.</h3>
          <p className="text-muted-foreground">
            Follow us daily for reliable and up-to-date news.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function Value({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border p-4">
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </div>
  )
}
