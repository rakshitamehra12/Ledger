import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold">About Ledger</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Placeholder page describing the Ledger campus events portal and room booking flow.
        </p>
      </main>
      <Footer />
    </div>
  );
}