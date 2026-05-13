import { Button } from "@/components/ui/button";
import { BeforeAfter } from "@/components/ui/before-after";
import b1 from "@/assets/before-1.jpg";
import a1 from "@/assets/after-1.jpg";
import b2 from "@/assets/before-2.jpg";
import a2 from "@/assets/after-2.jpg";
import b3 from "@/assets/before-3.jpg";
import a3 from "@/assets/after-3.jpg";

const PAIRS = [
  { before: b1, after: a1, title: "Тканевые сиденья", desc: "Удалили въевшиеся пятна без разводов" },
  { before: b2, after: a2, title: "Потолок салона", desc: "Бережная чистка обивки потолка" },
  { before: b3, after: a3, title: "Коврики и пол", desc: "Глубокая чистка с экстрактором" },
];

export function Works() {
  return (
    <section id="works" className="py-20 md:py-32" aria-labelledby="works-h">
      <div className="container-x">
        <div className="text-center mb-14">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Наши работы</span>
          <h2 id="works-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Передвиньте ползунок
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Сравните салон до и после нашей работы — реальные кейсы клиентов.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {PAIRS.map((p, i) => (
            <div key={i} className="group">
              <BeforeAfter before={p.before} after={p.after} alt={p.title} />
              <div className="mt-4 px-1">
                <h3 className="font-display font-bold text-lg">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="rounded-full h-12 px-8 border-2">
            Смотреть больше работ
          </Button>
        </div>
      </div>
    </section>
  );
}
