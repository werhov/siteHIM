import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Андрей К.",
    car: "BMW X5",
    text: "Приехали вовремя, всё сделали аккуратно. Салон как новый, запах табака полностью ушёл. Рекомендую!",
    source: "Яндекс",
  },
  {
    name: "Мария С.",
    car: "Toyota Camry",
    text: "После собаки сидения были в шерсти и пятнах. Ребята отчистили всё до идеала, плюс озонация — машина пахнет свежестью.",
    source: "2ГИС",
  },
  {
    name: "Игорь П.",
    car: "Mercedes V-Class",
    text: "Заказывал детейлинг минивэна перед продажей. Подняли цену на 80 тысяч благодаря чистоте салона. Топ.",
    source: "Google",
  },
  {
    name: "Елена В.",
    car: "Kia Sportage",
    text: "Очень удобно — мастер приехал к подъезду, я в это время работала из дома. Через 3 часа машина блестит.",
    source: "Яндекс",
  },
  {
    name: "Дмитрий М.",
    car: "Audi Q7",
    text: "Профессионалы. Пятна от детского сока удалили без следа. Цена честная, без скрытых доплат.",
    source: "2ГИС",
  },
  {
    name: "Светлана Р.",
    car: "Hyundai Solaris",
    text: "Заказала частичную химчистку — делали быстро, чисто, без запахов после. Спасибо команде ХимАВТО!",
    source: "Google",
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-32" aria-labelledby="rev-h">
      <div className="container-x">
        <div className="text-center mb-14">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Отзывы</span>
          <h2 id="rev-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Нам доверяют тысячи
          </h2>
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="flex">
              {[1,2,3,4,5].map((i) => <Star key={i} className="w-5 h-5 fill-primary text-primary" />)}
            </div>
            <span className="font-bold">4.9</span>
            <span className="text-muted-foreground text-sm">· 2 400+ отзывов</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <article key={i} className="p-6 rounded-2xl bg-surface-muted border border-transparent hover:border-border/60 hover:bg-background hover:shadow-[var(--shadow-soft)] transition-all">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center font-display font-bold text-primary">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground">{r.car}</div>
                </div>
                <span className="ml-auto text-[11px] px-2.5 py-1 rounded-full bg-background border border-border/60 text-muted-foreground">
                  {r.source}
                </span>
              </div>
              <div className="mt-4 flex">
                {[1,2,3,4,5].map((i) => <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />)}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
