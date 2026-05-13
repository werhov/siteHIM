import { motion } from "framer-motion";
import { Clock, Sparkles, ShieldCheck, MapPin, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-car.png";

const PERKS = [
  { icon: Clock, label: "Выезд в удобное время" },
  { icon: Sparkles, label: "Профессиональная автохимия" },
  { icon: ShieldCheck, label: "Безопасные материалы" },
  { icon: MapPin, label: "Работаем по всему городу" },
  { icon: Award, label: "Гарантия качества" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_0%,oklch(0.95_0.04_145/0.6),transparent_70%)]" />

      <div className="container-x grid lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-12 lg:pt-20 pb-16 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Работаем 7 дней в неделю
          </span>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight">
            Выездная{" "}
            <span className="bg-gradient-to-r from-primary to-[var(--primary-glow)] bg-clip-text text-transparent">
              ХимАвто
            </span>{" "}
            чистка
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Профессиональная химчистка автомобиля с выездом к&nbsp;вам домой,
            в&nbsp;офис или на парковку. Современное оборудование,
            безопасная химия.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {PERKS.map((p) => (
              <li key={p.label} className="flex items-center gap-3 text-sm">
                <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent flex items-center justify-center">
                  <p.icon className="w-4 h-4 text-primary" />
                </span>
                <span className="font-medium">{p.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full h-14 px-8 text-base bg-primary hover:bg-primary/90 shadow-[var(--shadow-glow)]"
            >
              <a href="#calculator">
                Рассчитать стоимость
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full h-14 px-8 text-base border-2"
            >
              <a href="#contacts">Оставить заявку</a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative flex flex-col"
        >
          <div className="absolute -inset-8 bg-gradient-to-br from-primary/30 to-transparent blur-3xl -z-10" />
          <div className="relative rounded-3xl overflow-hidden bg-surface-muted shadow-[var(--shadow-elevated)]">
            <img
              src={heroImg}
              alt="Премиальный автомобиль с оборудованием для химчистки"
              width={1280}
              height={960}
              className="w-full h-auto object-cover max-h-[300px] sm:max-h-[400px] lg:max-h-none"
            />
          </div>

          {/* Desktop: absolute positioned */}
          <div className="absolute -bottom-6 -left-6 bg-background rounded-2xl p-5 shadow-[var(--shadow-elevated)] border border-border/60 hidden lg:block">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-background bg-gradient-to-br from-muted to-accent"
                  />
                ))}
              </div>
              <div>
                <div className="text-2xl font-bold font-display">2 400+</div>
                <div className="text-xs text-muted-foreground">довольных клиентов</div>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: inline below image */}
          <div className="mt-4 bg-background rounded-2xl p-4 shadow-[var(--shadow-elevated)] border border-border/60 lg:hidden">
            <div className="flex items-center justify-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-background bg-gradient-to-br from-muted to-accent"
                  />
                ))}
              </div>
              <div>
                <div className="text-2xl font-bold font-display">2 400+</div>
                <div className="text-xs text-muted-foreground">довольных клиентов</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
