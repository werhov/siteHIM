import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import full from "@/assets/service-full.jpg";
import seats from "@/assets/service-seats.jpg";
import ceiling from "@/assets/service-ceiling.jpg";
import floor from "@/assets/service-floor.jpg";
import doors from "@/assets/service-doors.jpg";
import trunk from "@/assets/service-trunk.jpg";
import ozone from "@/assets/service-ozone.jpg";
import detailing from "@/assets/service-detailing.jpg";

const SERVICES = [
  { img: full, name: "Полная химчистка", desc: "Глубокая чистка всего салона", price: "6 500 ₽" },
  { img: seats, name: "Частичная химчистка", desc: "Сиденья, пластик, двери, багажник", price: "4 500 ₽" },
  { img: seats, name: "Химчистка сидений", desc: "Ткань, кожа, алькантара", price: "2 500 ₽" },
  { img: ceiling, name: "Чистка потолка", desc: "Бережно с обивкой и без разводов", price: "1 800 ₽" },
  { img: floor, name: "Чистка пола", desc: "Ковролин и резиновые коврики", price: "1 200 ₽" },
  { img: doors, name: "Чистка дверных карт", desc: "Пластик и обивка дверей", price: "1 200 ₽" },
  { img: trunk, name: "Чистка багажника", desc: "Ниши, обивка, инструмент", price: "1 500 ₽" },
  { img: ozone, name: "Удаление запахов", desc: "Табак, питомцы, влага", price: "1 200 ₽" },
  { img: ozone, name: "Озонация салона", desc: "Антибактериальная обработка", price: "1 500 ₽" },
  { img: detailing, name: "Детейлинг уборка", desc: "Премиум-уровень, с финишем", price: "9 900 ₽" },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-surface-muted" aria-labelledby="services-h">
      <div className="container-x">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div>
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Услуги</span>
            <h2 id="services-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-2xl">
              Каждой детали — внимание
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            От частичной чистки сидений до полного детейлинга салона. Используем профессиональную химию и оборудование.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.name + i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              className="group relative bg-background rounded-2xl overflow-hidden border border-border/60 hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display font-bold text-lg leading-tight">{s.name}</h3>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all flex-shrink-0" />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                <div className="mt-4 pt-4 border-t border-border/60 flex items-baseline gap-1.5">
                  <span className="text-xs text-muted-foreground">от</span>
                  <span className="font-display font-bold text-xl">{s.price}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
