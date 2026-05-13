import sedan from "@/assets/car-sedan.jpg";
import minivan from "@/assets/car-minivan.jpg";
import truck from "@/assets/car-truck.jpg";

export const MIN_ORDER = 3500;
export const TRAVEL_FEE = 500;

export type CarType = {
  id: string;
  name: string;
  image: string;
  multiplier: number;
};

export const CAR_TYPES: CarType[] = [
  { id: "sedan", name: "Легковые", image: sedan, multiplier: 1 },
  { id: "minivan", name: "Минивэны", image: minivan, multiplier: 1.25 },
  { id: "truck", name: "Тягачи", image: truck, multiplier: 1.5 },
];

export type Package = {
  id: "full" | "partial";
  name: string;
  price: number;
  includes: string[];
};

export const PACKAGES: Package[] = [
  {
    id: "full",
    name: "Полная химчистка",
    price: 6500,
    includes: [
      "Чистка сидений",
      "Чистка всего пластика",
      "Чистка багажника",
      "Чистка дверных карт",
      "Чистка пола",
      "Чистка потолка",
    ],
  },
  {
    id: "partial",
    name: "Частичная химчистка",
    price: 4500,
    includes: [
      "Чистка сидений",
      "Чистка всего пластика",
      "Чистка багажника",
      "Чистка дверных карт",
    ],
  },
];

export type Extra = {
  id: string;
  name: string;
  price: number;
  icon: string;
};

export const EXTRAS: Extra[] = [
  { id: "ozone", name: "Озонация салона", price: 1500, icon: "Wind" },
  { id: "smell", name: "Удаление запахов", price: 1200, icon: "SprayCan" },
  { id: "leather", name: "Кондиционер кожи", price: 1800, icon: "Sparkles" },
  { id: "engine", name: "Чистка моторного отсека", price: 2200, icon: "Cog" },
  { id: "polish", name: "Полировка пластика", price: 1400, icon: "Gem" },
  { id: "antirain", name: "Антидождь на стёкла", price: 900, icon: "Droplets" },
];
