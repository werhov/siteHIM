import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { Works } from "@/components/landing/Works";
import { Calculator } from "@/components/landing/Calculator";
import { Advantages } from "@/components/landing/Advantages";
import { Process } from "@/components/landing/Process";
import { Reviews } from "@/components/landing/Reviews";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Services />
        <Works />
        <Calculator />
        <Advantages />
        <Process />
        <Reviews />
        <CTA />
      </main>
      <Footer />
      <Toaster position="top-center" richColors />
    </div>
  );
}
