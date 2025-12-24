import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

export const metadata = {
  title: "Contact Us | DailyNews",
  description: "Get in touch with DailyNews for feedback, support, or collaboration.",
}

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-5xl py-12 space-y-10">
      
      {/* Header */}
      <div className="space-y-4">
        <Badge variant="secondary">Contact</Badge>
        <h1 className="text-4xl font-bold tracking-tight">
          Get in Touch With Us
        </h1>
        <p className="text-muted-foreground text-lg">
          Have a question, feedback, or news tip? We’d love to hear from you.
        </p>
      </div>

      <Separator />

      <div className="grid gap-6 md:grid-cols-2">
        
        {/* Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle>📍 Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p><strong>Email:</strong> contact@newsportal.com</p>
            <p><strong>Phone:</strong> +880 1XXX-XXXXXX</p>
            <p><strong>Office:</strong> Dhaka, Bangladesh</p>
            <p className="text-sm">
              For press releases or urgent matters, please mention
              <span className="font-medium"> “Press”</span> in the subject line.
            </p>
          </CardContent>
        </Card>

        {/* Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle>✉️ Send Us a Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input placeholder="Your Name" />
            <Input type="email" placeholder="Your Email" />
            <Input placeholder="Subject" />
            <Textarea placeholder="Your Message" rows={5} />
            <Button className="w-full">Send Message</Button>
          </CardContent>
        </Card>

      </div>

      {/* Footer CTA */}
      <Card className="bg-muted">
        <CardContent className="py-8 text-center space-y-2">
          <h3 className="text-xl font-semibold">Your Voice Matters</h3>
          <p className="text-muted-foreground">
            Reader feedback helps us improve and stay accountable.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
