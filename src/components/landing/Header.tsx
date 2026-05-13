import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { href: "#services", label: "Услуги" },
  { href: "#works", label: "Работы" },
  { href: "#calculator", label: "Калькулятор" },
  { href: "#reviews", label: "Отзывы" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/75 border-b border-border/60">
      <div className="container-x flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[var(--primary-glow)] flex items-center justify-center shadow-[var(--shadow-glow)]">
            <span className="text-primary-foreground font-bold text-sm">ХА</span>
          </div>
          <span className="font-display font-bold text-lg tracking-tight">ХимАВТО</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+79001234567"
            className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
          >
            <Phone className="w-4 h-4" />
            +7 (900) 123-45-67
          </a>
          <Button asChild size="sm" className="rounded-full bg-foreground text-background hover:bg-foreground/90">
            <a href="#calculator">Заказать</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
