import { Phone, MessageCircle, Send, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer id="contacts" className="border-t border-border/60 bg-surface-muted">
      <div className="container-x py-16">
        <div className="grid lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[var(--primary-glow)] flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">ХА</span>
              </div>
              <span className="font-display font-bold text-lg">ХимАВТО</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Выездная химчистка автомобилей премиум-класса. Работаем по всему городу.
            </p>
          </div>

          <div>
            <div className="font-display font-bold mb-4">Контакты</div>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="tel:+79001234567" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4" /> +7 (900) 123-45-67
                </a>
              </li>
              <li>
                <a href="https://wa.me/79001234567" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="https://t.me/himavto" className="flex items-center gap-2 hover:text-primary transition-colors">
                  <Send className="w-4 h-4" /> Telegram
                </a>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-display font-bold mb-4">Адрес</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                г. Москва, выезд по всему городу
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Ежедневно, 8:00 — 22:00
              </li>
            </ul>
          </div>

          <div>
            <div className="font-display font-bold mb-4">Меню</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-foreground transition-colors">Услуги</a></li>
              <li><a href="#works" className="hover:text-foreground transition-colors">Работы</a></li>
              <li><a href="#calculator" className="hover:text-foreground transition-colors">Калькулятор</a></li>
              <li><a href="#reviews" className="hover:text-foreground transition-colors">Отзывы</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} ХимАВТО. Все права защищены.</div>
          <a href="#" className="hover:text-foreground transition-colors">Политика конфиденциальности</a>
        </div>
      </div>
    </footer>
  );
}
