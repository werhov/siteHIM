import { Button } from "@/components/ui/button";
import bg from "@/assets/cta-bg.jpg";

export function CTA() {
  return (
    <section className="py-20 md:py-32">
      <div className="container-x">
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-20 md:py-28 text-center"
          style={{
            backgroundImage: `linear-gradient(135deg, oklch(0.18 0.01 240 / 0.85), oklch(0.18 0.01 240 / 0.65)), url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,oklch(0.65_0.18_145/0.25),transparent_70%)]" />
          <div className="relative max-w-3xl mx-auto text-background">
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Вернём вашему автомобилю <br />
              <span className="text-primary">свежесть и чистоту</span> уже сегодня
            </h2>
            <p className="mt-6 text-lg text-background/70 max-w-xl mx-auto">
              Свободные слоты на ближайшие 24 часа. Оставьте заявку — перезвоним в течение 10 минут.
            </p>
            <div className="mt-10">
              <Button
                asChild
                size="lg"
                className="rounded-full h-14 px-10 text-base bg-primary hover:bg-primary/90 shadow-[var(--shadow-glow)]"
              >
                <a href="#calculator">Заказать химчистку</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
