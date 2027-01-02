import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
        <h1 className="text-2xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-neutral-600">
          Placeholder page for student and club organizer sign-in.
        </p>
      </main>
      <Footer />
    </div>
  );
}