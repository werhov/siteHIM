import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Wind, SprayCan, Sparkles, Cog, Gem, Droplets, AlertCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CAR_TYPES,
  PACKAGES,
  EXTRAS,
  TRAVEL_FEE,
  MIN_ORDER,
} from "@/lib/calculator-data";
import { toast } from "sonner";

const ICONS = { Wind, SprayCan, Sparkles, Cog, Gem, Droplets } as const;

function fmt(n: number) {
  return n.toLocaleString("ru-RU") + " ₽";
}

export function Calculator() {
  const [carId, setCarId] = useState(CAR_TYPES[0].id);
  const [pkgId, setPkgId] = useState<"full" | "partial">("full");
  const [extras, setExtras] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<"full" | "partial" | null>("full");

  const car = CAR_TYPES.find((c) => c.id === carId)!;
  const pkg = PACKAGES.find((p) => p.id === pkgId)!;

  const { subtotal, total, belowMin } = useMemo(() => {
    const pkgPrice = Math.round(pkg.price * car.multiplier);
    const extrasTotal = EXTRAS.filter((e) => extras.has(e.id)).reduce(
      (s, e) => s + e.price,
      0,
    );
    const sub = pkgPrice + extrasTotal;
    const t = sub + TRAVEL_FEE;
    return { subtotal: sub, total: t, belowMin: t < MIN_ORDER };
  }, [car, pkg, extras]);

  const toggleExtra = (id: string) =>
    setExtras((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <section id="calculator" className="py-20 md:py-32 bg-surface-muted" aria-labelledby="calc-h">
      <div className="container-x">
        <div className="text-center mb-14">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Калькулятор</span>
          <h2 id="calc-h" className="mt-2 font-display text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Соберите свой пакет
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Рассчитайте стоимость за минуту — без звонков и менеджеров.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          <div className="space-y-10">
            {/* Step 1 */}
            <Step number={1} title="Выберите тип автомобиля">
              <div className="grid sm:grid-cols-3 gap-4">
                {CAR_TYPES.map((c) => {
                  const active = c.id === carId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setCarId(c.id)}
                      className={`relative bg-background rounded-2xl overflow-hidden text-left transition-all duration-200 ${
                        active
                          ? "ring-2 ring-primary shadow-[var(--shadow-glow)] -translate-y-0.5"
                          : "border border-border/60 hover:border-primary/40 hover:-translate-y-0.5"
                      }`}
                    >
                      <div className="aspect-[4/3] bg-surface-muted overflow-hidden">
                        <img src={c.image} alt={c.name} className="w-full h-full object-contain p-2" loading="lazy" />
                      </div>
                      <div className="p-4 flex items-center justify-between">
                        <span className="font-medium">{c.name}</span>
                        {active && (
                          <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3.5 h-3.5 text-primary-foreground" />
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Step>

            {/* Step 2 */}
            <Step number={2} title="Тип химчистки">
              <div className="grid md:grid-cols-2 gap-4">
                {PACKAGES.map((p) => {
                  const active = p.id === pkgId;
                  const open = expanded === p.id;
                  return (
                    <div
                      key={p.id}
                      className={`bg-background rounded-2xl overflow-hidden transition-all ${
                        active ? "ring-2 ring-primary shadow-[var(--shadow-glow)]" : "border border-border/60"
                      }`}
                    >
                      <button
                        onClick={() => {
                          setPkgId(p.id);
                          setExpanded(p.id);
                        }}
                        className="w-full p-5 text-left flex items-start justify-between gap-4"
                      >
                        <div>
                          <div className="font-display font-bold text-xl">{p.name}</div>
                          <div className="mt-1 text-sm text-muted-foreground">
                            от {fmt(Math.round(p.price * car.multiplier))}
                          </div>
                        </div>
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                            active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {active ? <Check className="w-4 h-4" /> : <span className="w-2 h-2 rounded-full bg-current" />}
                        </div>
                      </button>
                      <button
                        onClick={() => setExpanded(open ? null : p.id)}
                        className="w-full px-5 pb-3 flex items-center justify-between text-sm text-muted-foreground hover:text-foreground"
                      >
                        <span>Что входит</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <ul className="px-5 pb-5 space-y-2">
                              {p.includes.map((it) => (
                                <li key={it} className="flex items-center gap-2 text-sm">
                                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                  {it}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </Step>

            {/* Step 3 */}
            <Step number={3} title="Дополнительные услуги">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EXTRAS.map((e) => {
                  const active = extras.has(e.id);
                  const Icon = ICONS[e.icon as keyof typeof ICONS];
                  return (
                    <button
                      key={e.id}
                      onClick={() => toggleExtra(e.id)}
                      className={`bg-background rounded-2xl p-4 text-left transition-all duration-200 ${
                        active
                          ? "ring-2 ring-primary bg-accent/40 -translate-y-0.5"
                          : "border border-border/60 hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                            active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            active ? "border-primary bg-primary" : "border-muted-foreground/30"
                          }`}
                        >
                          {active && <Check className="w-3 h-3 text-primary-foreground" />}
                        </div>
                      </div>
                      <div className="mt-3 font-medium text-sm">{e.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground">+ {fmt(e.price)}</div>
                    </button>
                  );
                })}
              </div>
            </Step>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-background rounded-3xl p-6 md:p-7 shadow-[var(--shadow-elevated)] border border-border/60">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Ваш заказ
              </div>

              <div className="mt-5 space-y-4">
                <Row label="Тип авто" value={car.name} />
                <Row label="Пакет" value={pkg.name} />
                <Row label="Стоимость пакета" value={fmt(Math.round(pkg.price * car.multiplier))} />

                {extras.size > 0 && (
                  <div className="pt-3 border-t border-border/60 space-y-2">
                    {EXTRAS.filter((e) => extras.has(e.id)).map((e) => (
                      <Row key={e.id} label={e.name} value={fmt(e.price)} muted />
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-border/60">
                  <Row label="Выезд мастера" value={fmt(TRAVEL_FEE)} muted />
                </div>

                <div className="pt-4 border-t-2 border-foreground/10">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-muted-foreground">Итого</span>
                    <span className="font-display font-extrabold text-4xl text-primary">
                      {fmt(total)}
                    </span>
                  </div>
                </div>

                {belowMin && (
                  <div className="flex gap-2 p-3 rounded-xl bg-destructive/10 text-destructive text-xs">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>Минимальная стоимость выезда — {fmt(MIN_ORDER)}. Добавьте услуги.</span>
                  </div>
                )}

                <Button
                  size="lg"
                  disabled={belowMin}
                  onClick={() => toast.success("Заявка отправлена! Мы перезвоним в течение 10 минут.")}
                  className="w-full h-14 rounded-full text-base bg-gradient-to-r from-primary to-[var(--primary-glow)] hover:opacity-95 shadow-[var(--shadow-glow)]"
                >
                  Оставить заявку
                </Button>

                <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <span className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-semibold">
          {number}
        </span>
        <h3 className="font-display text-2xl font-bold">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Row({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className={`text-sm ${muted ? "text-muted-foreground" : ""}`}>{label}</span>
      <span className={`font-medium text-sm ${muted ? "text-muted-foreground" : ""}`}>{value}</span>
    </div>
  );
}
