
export default function PrivacyPage() {
  return (
    <div className="container mx-auto py-12 max-w-3xl space-y-6">
      <h1 className="text-4xl font-bold text-center">Privacy Policy</h1>

      <p className="text-muted-foreground">
        We respect your privacy and are committed to protecting your personal information.
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Information We Collect</h2>
        <p className="text-muted-foreground">
          We may collect basic information such as name, email, and usage data
          to improve our services.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">How We Use Information</h2>
        <p className="text-muted-foreground">
          Information is used to enhance user experience, improve content quality,
          and maintain platform security.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Third-party Services</h2>
        <p className="text-muted-foreground">
          We may use third-party tools for analytics and advertisements, which may
          collect non-personal data.
        </p>
      </section>
    </div>
  )
}
