import { useEffect, useRef, useState } from "react";
import CardFood, { type Food } from "./CardFood";

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  foods: Food[];
}

interface MenuFoodProps {
  categories?: MenuCategory[];
  onSelect?: (food: Food) => void;
  cartQuantities?: Record<number, number>;
  hasCartItems?: boolean;
}

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=85`;

const defaultCategories: MenuCategory[] = [
  {
    id: "platos-fuertes",
    name: "Platos fuertes",
    description: "Cortes y preparaciones a la parrilla, listos para compartir.",
    foods: [
      {
        id: 1,
        name: "Hamburguesa Especial",
        description:
          "Carne premium a la parrilla, queso cheddar, lechuga fresca y nuestra salsa especial.",
        longDescription:
          "Medallón de 200 g de carne angus asada a las brasas, doble queso cheddar fundido, lechuga crocante, tomate maduro y nuestra salsa ahumada de la casa en pan brioche artesanal tostado con mantequilla.",
        image: u("1568901346375-23c9450c58cd"),
        price: 14.5,
        category: "Platos fuertes",
        prepTime: "15–20 min",
        calories: 780,
        servings: "1 persona",
        tag: "Más pedido",
        ingredients: [
          "Carne angus 200 g",
          "Queso cheddar",
          "Pan brioche",
          "Lechuga orgánica",
          "Tomate maduro",
          "Salsa especial"
        ],
        allergens: ["Gluten", "Lácteos", "Huevo"],
        extras: [
          { id: "bacon", name: "Tocineta ahumada crocante", price: 2.0 },
          { id: "extra-cheddar", name: "Doble queso cheddar", price: 1.5 },
          { id: "fries", name: "Papas rústicas con romero", price: 3.0 }
        ]
      },
      {
        id: 5,
        name: "Lomo Saltado",
        description:
          "Jugosos trozos de carne salteados con cebolla, tomate, papas fritas y arroz.",
        longDescription:
          "Lomo fino de res flameado al wok a fuego alto con cebolla morada crocante, tomate fresco, salsa de soya y vinagre balsámico, servido con papas amarillas doradas y arroz blanco graneado.",
        image: u("1512058564366-18510be2db19"),
        price: 17.5,
        category: "Platos fuertes",
        prepTime: "18–22 min",
        calories: 820,
        servings: "1 persona",
        tag: "Chef",
        ingredients: [
          "Lomo fino de res",
          "Cebolla morada",
          "Tomate",
          "Cilantro fresco",
          "Papas fritas",
          "Arroz blanco"
        ],
        allergens: ["Soya"],
        extras: [
          { id: "fried-egg", name: "Huevo frito montado", price: 1.5 },
          { id: "plantain", name: "Plátano maduro frito", price: 1.75 }
        ]
      },
      {
        id: 6,
        name: "Churrasco a la Parrilla",
        description:
          "Corte jugoso de res al carbón, acompañado de papas rústicas y chimichurri casero.",
        longDescription:
          "Corte selecto de 300 g sellado sobre brasas de quebracho para conservar todos sus jugos, servido con papas rústicas al romero, vegetales asados y nuestro chimichurri de hierbas frescas.",
        image: u("1600891964092-4316c288032e"),
        price: 21.0,
        category: "Platos fuertes",
        prepTime: "20–25 min",
        calories: 890,
        servings: "1 persona",
        tag: "Parrilla",
        ingredients: [
          "Churrasco 300 g",
          "Sal marina en escamas",
          "Papas rústicas",
          "Romero fresco",
          "Chimichurri casero"
        ],
        allergens: [],
        extras: [
          { id: "provolone", name: "Provolone fundido al orégano", price: 3.5 },
          { id: "extra-chimi", name: "Porción extra de chimichurri", price: 1.0 }
        ]
      }
    ]
  },
  {
    id: "pizzas-pastas",
    name: "Pizzas y pastas",
    description: "Masa artesanal y recetas italianas de la casa.",
    foods: [
      {
        id: 2,
        name: "Pizza Pepperoni",
        description:
          "Masa artesanal, salsa de tomate natural, mozzarella y pepperoni horneado.",
        longDescription:
          "Masa madre fermentada 48 horas y horneada a la piedra para lograr bordes aireados y crujientes, cubierta con salsa de tomate San Marzano, mozzarella fior di latte y rodajas de pepperoni ligeramente picante.",
        image: u("1628840042765-356cda07504e"),
        price: 16.0,
        category: "Pizzas y pastas",
        prepTime: "15–20 min",
        calories: 920,
        servings: "Para compartir",
        tag: "Favorita",
        ingredients: [
          "Masa madre",
          "Tomate San Marzano",
          "Mozzarella fresca",
          "Pepperoni",
          "Orégano",
          "Aceite de oliva"
        ],
        allergens: ["Gluten", "Lácteos"],
        extras: [
          { id: "burrata", name: "Centro de burrata fresca", price: 3.5 },
          { id: "hot-honey", name: "Miel picante artesanal", price: 1.25 }
        ]
      },
      {
        id: 3,
        name: "Pasta Alfredo",
        description:
          "Pasta italiana con pollo, crema de leche, queso parmesano y especias.",
        longDescription:
          "Fettuccine al dente salteado en salsa cremosa de mantequilla clarificada, crema fresca y parmesano estacionado 24 meses, coronado con pechuga de pollo a la parrilla y pimienta negra recién molida.",
        image: u("1645112411341-6c4fd023714a"),
        price: 15.0,
        category: "Pizzas y pastas",
        prepTime: "15 min",
        calories: 710,
        servings: "1 persona",
        ingredients: [
          "Fettuccine italiano",
          "Pechuga de pollo",
          "Crema de leche",
          "Parmesano 24 meses",
          "Ajo asado",
          "Perejil fresco"
        ],
        allergens: ["Gluten", "Lácteos", "Huevo"],
        extras: [
          { id: "mushrooms", name: "Champiñones salteados", price: 2.0 },
          { id: "garlic-bread", name: "Pan de ajo horneado", price: 2.25 }
        ]
      }
    ]
  },
  {
    id: "ensaladas",
    name: "Ensaladas",
    description: "Frescas, ligeras y preparadas al momento.",
    foods: [
      {
        id: 4,
        name: "Ensalada César",
        description:
          "Lechuga fresca, pollo a la plancha, queso parmesano y aderezo César.",
        longDescription:
          "Corazones de lechuga romana seleccionados cada mañana, pechuga de pollo marinada en hierbas a la plancha, crutones dorados al ajo, láminas de parmesano y aderezo César clásico preparado al momento.",
        image: u("1546793665-c74683f339c1"),
        price: 11.5,
        category: "Ensaladas",
        prepTime: "10 min",
        calories: 430,
        servings: "1 persona",
        tag: "Ligera",
        ingredients: [
          "Lechuga romana",
          "Pollo a la plancha",
          "Láminas de parmesano",
          "Crutones al ajo",
          "Aderezo César"
        ],
        allergens: ["Gluten", "Lácteos", "Huevo", "Pescado"],
        extras: [
          { id: "avocado", name: "Aguacate en láminas", price: 2.0 },
          { id: "extra-chicken", name: "Porción extra de pollo", price: 3.0 }
        ]
      }
    ]
  },
  {
    id: "postres",
    name: "Postres",
    description: "El cierre dulce perfecto.",
    foods: [
      {
        id: 7,
        name: "Torta de Chocolate",
        description:
          "Bizcocho húmedo de cacao, relleno de ganache y cubierto con chocolate semiamargo.",
        longDescription:
          "Tres capas de bizcocho intenso de cacao ecuatoriano al 70%, intercaladas con ganache sedoso y bañadas en cobertura brillante de chocolate semiamargo. Ideal para acompañar con café.",
        image: u("1578985545062-69928b1d9587"),
        price: 7.5,
        category: "Postres",
        prepTime: "5 min",
        calories: 520,
        servings: "1 porción",
        tag: "Irresistible",
        ingredients: [
          "Cacao 70%",
          "Ganache de chocolate",
          "Mantequilla",
          "Azúcar mascabo",
          "Vainilla natural"
        ],
        allergens: ["Gluten", "Lácteos", "Huevo"],
        extras: [
          { id: "ice-cream", name: "Bola de helado de vainilla", price: 2.0 },
          { id: "berries", name: "Frutos rojos frescos", price: 1.75 }
        ]
      },
      {
        id: 8,
        name: "Donas Glaseadas",
        description:
          "Donas recién horneadas con glaseado de vainilla y toppings de temporada.",
        longDescription:
          "Trío de donas esponjosas recién salidas de cocina, bañadas en glaseado artesanal de vainilla de Madagascar, chocolate tibio y crocantes de frutos secos.",
        image: u("1551024601-bec78aea704b"),
        price: 6.5,
        category: "Postres",
        prepTime: "5–8 min",
        calories: 460,
        servings: "3 unidades",
        ingredients: [
          "Masa brioche dulce",
          "Glaseado de vainilla",
          "Cacao",
          "Toppings de temporada"
        ],
        allergens: ["Gluten", "Lácteos", "Huevo"],
        extras: [
          { id: "caramel-dip", name: "Salsa tibia de dulce de leche", price: 1.5 }
        ]
      }
    ]
  },
  {
    id: "bebidas",
    name: "Bebidas",
    description: "Refrescantes, naturales y bien frías.",
    foods: [
      {
        id: 9,
        name: "Limonada de la Casa",
        description:
          "Limón exprimido al momento, hielo y un toque de menta fresca.",
        longDescription:
          "Preparada al instante con limones recién exprimidos, almíbar ligero de caña, abundante hielo cristalino y hojas maceradas de hierbabuena fresca.",
        image: u("1544145945-f90425340c7e"),
        price: 4.5,
        category: "Bebidas",
        prepTime: "5 min",
        calories: 110,
        servings: "450 ml",
        tag: "Refrescante",
        ingredients: [
          "Limón recién exprimido",
          "Menta fresca",
          "Almíbar natural",
          "Hielo"
        ],
        allergens: [],
        extras: [
          { id: "ginger", name: "Toque de jengibre fresco", price: 0.75 },
          { id: "sparkling", name: "Con agua con gas", price: 0.5 }
        ]
      },
      {
        id: 10,
        name: "Café Helado",
        description:
          "Espresso intenso servido con hielo, leche cremosa y un toque de caramelo.",
        longDescription:
          "Doble shot de espresso de grano arábica tostado medio, enfriado al instante sobre hielo, mezclado con leche sedosa y un hilo de caramelo salado artesanal.",
        image: u("1556679343-c7306c1976bc"),
        price: 5.25,
        category: "Bebidas",
        prepTime: "5 min",
        calories: 190,
        servings: "400 ml",
        ingredients: [
          "Doble espresso arábica",
          "Leche cremosa",
          "Caramelo salado",
          "Hielo"
        ],
        allergens: ["Lácteos"],
        extras: [
          { id: "oat-milk", name: "Cambiar a leche de avena", price: 1.0 },
          { id: "extra-shot", name: "Shot extra de espresso", price: 1.25 }
        ]
      }
    ]
  }
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function MenuFood({
  categories = defaultCategories,
  onSelect,
  cartQuantities,
  hasCartItems = false
}: MenuFoodProps) {
  const visible = categories.filter((c) => c.foods.length > 0);

  const [active, setActive] = useState(visible[0]?.id ?? "");

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const clickLock = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Resalta la categoría visible mientras se hace scroll */
  useEffect(() => {
    if (visible.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLock.current) return;
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id.replace("menu-", ""));
      },
      { rootMargin: "-90px 0px -65% 0px", threshold: 0 }
    );

    visible.forEach((c) => {
      const el = sectionRefs.current[c.id];
      if (el) observer.observe(el);
    });

    /* Al llegar al final de la página, se marca la última categoría */
    const onScroll = () => {
      if (clickLock.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) setActive(visible[visible.length - 1].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories]);

  /* Mantiene el tab activo centrado dentro de la barra */
  useEffect(() => {
    const tab = tabRefs.current[active];
    const bar = tabsRef.current;
    if (!tab || !bar) return;
    bar.scrollTo({
      left: tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  }, [active]);

  const goTo = (id: string) => {
    const el = sectionRefs.current[id];
    if (!el) return;

    setActive(id);
    if (clickLock.current) clearTimeout(clickLock.current);
    clickLock.current = setTimeout(() => {
      clickLock.current = null;
    }, 800);

    el.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start"
    });
  };

  return (
    <div className="w-full bg-[#FFFCF6]">
      {/* Barra de categorías */}
      <nav
        aria-label="Categorías del menú"
        className="sticky top-0 z-20 border-b border-[#F1E9DA] bg-[#FFFCF6]/90 backdrop-blur-md"
      >
        <div
          ref={tabsRef}
          className="
            relative mx-auto flex max-w-3xl items-center gap-2
            overflow-x-auto px-4 py-3
            scrollbar-none [&::-webkit-scrollbar]:hidden
          "
        >
          {visible.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[cat.id] = el;
                }}
                type="button"
                onClick={() => goTo(cat.id)}
                aria-current={isActive ? "true" : undefined}
                className={`
                  shrink-0 whitespace-nowrap rounded-full
                  px-4 py-2 text-[13px] sm:text-sm font-semibold
                  transition-all duration-300
                  focus-visible:outline-none focus-visible:ring-2
                  focus-visible:ring-amber-400 focus-visible:ring-offset-2
                  ${
                    isActive
                      ? "bg-[#A66A19] text-white shadow-[0_6px_14px_-6px_rgba(166,106,25,0.6)]"
                      : "bg-[#FFF3DE] text-[#8A5A1A] ring-1 ring-inset ring-[#F3DDB3] hover:bg-[#FCE9C5]"
                  }
                `}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Secciones */}
      <div
        className={`mx-auto flex max-w-3xl flex-col gap-10 px-4 pt-6 sm:gap-12 sm:pt-8 transition-[padding] duration-300 ${
          hasCartItems ? "pb-32" : "pb-16"
        }`}
      >
        {visible.map((cat) => (
          <section
            key={cat.id}
            id={`menu-${cat.id}`}
            ref={(el) => {
              sectionRefs.current[cat.id] = el;
            }}
            aria-labelledby={`title-${cat.id}`}
            className="scroll-mt-19"
          >
            <header className="mb-4 sm:mb-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2
                  id={`title-${cat.id}`}
                  className="text-[22px] sm:text-[28px] font-bold tracking-[-0.02em] leading-tight text-[#1F1B16]"
                >
                  {cat.name}
                </h2>
                <span className="shrink-0 text-xs sm:text-[13px] font-medium text-[#A66A19]">
                  {cat.foods.length}{" "}
                  {cat.foods.length === 1 ? "opción" : "opciones"}
                </span>
              </div>

              {cat.description && (
                <p className="mt-1.5 text-[13px] sm:text-[15px] leading-relaxed text-[#6A645B]">
                  {cat.description}
                </p>
              )}

              <div
                aria-hidden="true"
                className="mt-4 h-px w-full bg-linear-to-r from-[#EBD6AE] via-[#F1E9DA] to-transparent"
              />
            </header>

            <CardFood
              foods={cat.foods}
              cartQuantities={cartQuantities}
              onSelect={(food) =>
                onSelect?.({ ...food, category: food.category ?? cat.name })
              }
            />
          </section>
        ))}
      </div>
    </div>
  );
}

export default MenuFood;