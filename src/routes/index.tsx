import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ХимАВТО — выездная химчистка авто в Москве" },
      {
        name: "description",
        content:
          "Профессиональная выездная химчистка автомобилей. Полная и частичная чистка салона, потолка, сидений. Безопасная химия, гарантия результата.",
      },
      { property: "og:title", content: "ХимАВТО — выездная химчистка авто" },
      {
        property: "og:description",
        content: "Премиум химчистка авто с выездом к вам. Рассчитайте стоимость онлайн.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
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
