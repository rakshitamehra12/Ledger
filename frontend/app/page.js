import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar />
      <Hero
        title="Campus Events & Activities"
        subtitle="Discover upcoming workshops, parliaments, and drives across campus."
        ctaLabel="Open Dashboard"
        ctaHref="/dashboard"
      />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card
            title="Annual Campus Treasure Hunt"
            description="Placeholder summary for a campus-wide student event."
          />
          <Card
            title="Student Parliament Session"
            description="Placeholder summary for the upcoming debate and policy session."
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}