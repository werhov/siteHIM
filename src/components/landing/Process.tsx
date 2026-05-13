const STEPS = [
  { n: "01", title: "Оставляете заявку", desc: "Через калькулятор или по телефону" },
  { n: "02", title: "Мы связываемся", desc: "Уточняем детали и согласовываем время" },
  { n: "03", title: "Выезжаем к вам", desc: "Приезжаем точно в назначенный час" },
  { n: "04", title: "Выполняем чистку", desc: "От 2 до 4 часов работы под ключ" },
  { n: "05", title: "Принимаете работу", desc: "Оплата только после вашей приёмки" },
];

export function Process() {
  return (
    <section className="py-20 md:py-32 bg-foreground text-background" aria-labelledby="proc-h">
      <div className="container-x">
        <div className="mb-14">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Процесс</span>
          <h2 id="proc-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-2xl">
            Как мы работаем
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-px bg-background/10 rounded-3xl overflow-hidden">
          {STEPS.map((s) => (
            <div key={s.n} className="relative p-7 bg-foreground hover:bg-foreground/95 transition-colors">
              <div className="font-display text-5xl font-extrabold text-primary/80">{s.n}</div>
              <h3 className="mt-6 font-display font-bold text-xl">{s.title}</h3>
              <p className="mt-2 text-sm text-background/60 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
