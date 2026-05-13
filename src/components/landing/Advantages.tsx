import { Truck, Timer, Wrench, Leaf, Droplets, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";

const ITEMS = [
  { icon: Truck, title: "Выезд к клиенту", desc: "Дом, офис, парковка — приедем в любую точку города" },
  { icon: Timer, title: "Экономия времени", desc: "Не нужно никуда ехать и ждать в очереди" },
  { icon: Wrench, title: "Профессиональная техника", desc: "Экстракторы, моющие пылесосы, парогенераторы" },
  { icon: Leaf, title: "Безопасная химия", desc: "Гипоаллергенные составы без агрессивных ПАВ" },
  { icon: Droplets, title: "Работа без воды", desc: "Не нужны розетки и подключение к водопроводу" },
  { icon: BadgeCheck, title: "Гарантия результата", desc: "Если что-то не понравится — переделаем бесплатно" },
];

export function Advantages() {
  return (
    <section className="py-20 md:py-32" aria-labelledby="adv-h">
      <div className="container-x">
        <div className="text-center mb-14">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Почему мы</span>
          <h2 id="adv-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Преимущества ХимАВТО
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ITEMS.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.05 }}
              className="group p-7 rounded-2xl bg-surface-muted hover:bg-background hover:shadow-[var(--shadow-soft)] transition-all duration-300 border border-transparent hover:border-border/60"
            >
              <div className="w-12 h-12 rounded-2xl bg-background group-hover:bg-accent flex items-center justify-center transition-colors">
                <it.icon className="w-5 h-5 text-primary" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display font-bold text-xl">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
