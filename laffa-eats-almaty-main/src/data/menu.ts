import shashlik from "@/assets/shashlik.jpg";
import lagman from "@/assets/lagman.jpg";
import plov from "@/assets/plov.jpg";
import steak from "@/assets/steak.jpg";
import syrniki from "@/assets/syrniki.jpg";
import ramen from "@/assets/ramen.jpg";

export type Dish = {
  name: string;
  description: string;
  price: string;
  image?: string;
  category: string;
};

export const categories = [
  "Шашлыки",
  "Супы и лагман",
  "Горячее",
  "Салаты",
  "Десерты",
  "Напитки",
] as const;

export const dishes: Dish[] = [
  {
    name: "Ассорти из шашлыков",
    description: "Баранина, говядина и курица на углях с маринованным луком",
    price: "5 900 ₸",
    image: shashlik,
    category: "Шашлыки",
  },
  {
    name: "Шашлык из баранины",
    description: "Сочные кусочки на мангале, лепёшка и соус в подарок",
    price: "2 700 ₸",
    category: "Шашлыки",
  },
  {
    name: "Гуйру лагман",
    description: "Тянутая лапша с говядиной и овощами в ароматном бульоне",
    price: "2 600 ₸",
    image: lagman,
    category: "Супы и лагман",
  },
  {
    name: "Рамен",
    description: "Насыщенный бульон, томлёная свинина, яйцо и зелёный лук",
    price: "3 200 ₸",
    image: ramen,
    category: "Супы и лагман",
  },
  {
    name: "Цомян",
    description: "Обжаренная лапша с мясом и овощами по-уйгурски",
    price: "2 500 ₸",
    category: "Супы и лагман",
  },
  {
    name: "Пеппер стейк",
    description: "Говяжий стейк в перечном соусе с овощами гриль",
    price: "4 900 ₸",
    image: steak,
    category: "Горячее",
  },
  {
    name: "Плов Шах",
    description: "Праздничный плов с бараниной, морковью и специями",
    price: "3 400 ₸",
    image: plov,
    category: "Горячее",
  },
  {
    name: "Манты",
    description: "Ручная лепка, сочная начинка из баранины (5 шт.)",
    price: "2 200 ₸",
    category: "Горячее",
  },
  {
    name: "Чебупели",
    description: "Хрустящие мини-чебуреки с мясом и бульоном внутри",
    price: "1 400 ₸",
    category: "Горячее",
  },
  {
    name: "Рукола с креветками",
    description: "Свежая рукола, тигровые креветки, черри и соус песто",
    price: "3 600 ₸",
    category: "Салаты",
  },
  {
    name: "Оливье",
    description: "Классический салат по домашнему рецепту",
    price: "1 800 ₸",
    category: "Салаты",
  },
  {
    name: "Сырники",
    description: "Творожные сырники со сметаной и ягодным джемом",
    price: "1 900 ₸",
    image: syrniki,
    category: "Десерты",
  },
  {
    name: "Чай восточный",
    description: "Чайник ароматного чая с травами и мёдом",
    price: "1 200 ₸",
    category: "Напитки",
  },
  {
    name: "Свежевыжатый сок",
    description: "Апельсин, яблоко или морковь — 300 мл",
    price: "1 500 ₸",
    category: "Напитки",
  },
];
