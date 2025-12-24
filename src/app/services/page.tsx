
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"


export const metadata = {
  title: "Our Services | DailyNews",
  description: "Explore the professional services provided by DailyNews.",
}

const services = [
  {
    title: "Breaking News Coverage",
    desc: "Real-time reporting with verified sources to keep you informed instantly.",
  },
  {
    title: "Investigative Journalism",
    desc: "In-depth research and fact-based investigative reports on critical issues.",
  },
  {
    title: "Editorial & Opinion",
    desc: "Expert opinions, analysis, and thought leadership from experienced editors.",
  },
  {
    title: "Press Release Publishing",
    desc: "Professional publishing of verified press releases and announcements.",
  },
  {
    title: "Media Partnership",
    desc: "Collaboration with organizations for ethical and transparent media coverage.",
  },
  {
    title: "Digital Advertising",
    desc: "Brand-safe advertising solutions targeted to the right audience.",
  },
]

export default function ServicesPage() {
 
  return (
    <div className="container mx-auto max-w-6xl py-12 space-y-10">

      {/* Header */}
      <div className="space-y-4">
        <Badge variant="secondary">Services</Badge>
        <h1 className="text-4xl font-bold tracking-tight">
          Professional News & Media Services
        </h1>
        <p className="text-muted-foreground text-lg max-w-3xl">
          Beyond reporting news, we provide reliable media services for
          organizations, brands, and the public — maintaining journalistic
          integrity at every step.
        </p>
      </div>

      <Separator />

      {/* Services Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Card key={i} className="hover:shadow-md transition">
            <CardHeader>
              <CardTitle>{service.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              {service.desc}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Why Choose Us */}
      <Card>
        <CardHeader>
          <CardTitle>⭐ Why Choose DailyNews</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3 text-muted-foreground">
          <Feature title="Trusted Reporting" desc="Accuracy-first newsroom workflow." />
          <Feature title="Experienced Team" desc="Journalists with real-world experience." />
          <Feature title="Wide Reach" desc="Thousands of daily readers across platforms." />
        </CardContent>
      </Card>

      {/* CTA */}
      <Card className="bg-muted">
        <CardContent className="py-8 text-center space-y-4">
          <h3 className="text-xl font-semibold">
            Interested in Working With Us?
          </h3>
          <p className="text-muted-foreground">
            Reach out for partnerships, advertising, or press inquiries.
          </p>
          <Link href="/contact"><Button variant="default" >Contact Us</Button></Link>
        </CardContent>
      </Card>

    </div>
  )
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-lg border p-4">
      <h4 className="font-medium">{title}</h4>
      <p className="text-sm mt-1">{desc}</p>
    </div>
  )
}
