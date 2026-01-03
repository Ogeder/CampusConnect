import { Navbar } from "@/landing/Navbar";
import { Hero } from "@/landing/Hero";
import { Features } from "@/landing/Features";
import { HowItWorks } from "@/landing/HowItWorks";
import { Enquiries } from "@/landing/Enquiries";
import { CTA } from "@/landing/CTA";
import { Footer } from "@/landing/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Enquiries />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
