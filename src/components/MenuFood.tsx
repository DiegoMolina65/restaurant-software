import { useEffect, useRef, useState } from "react";
import CardFood, { type Food } from "./CardFood";

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  foods: Food[];
}

interface MenuFood {
  categories?: MenuCategory[];
  onSelect?: (food: Food) => void;
}

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&q=85`;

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
        image: u("1568901346375-23c9450c58cd")
      },
      {
        id: 5,
        name: "Lomo Saltado",
        description:
          "Jugosos trozos de carne salteados con cebolla, tomate, papas fritas y arroz.",
        image: u("1512058564366-18510be2db19")
      },
      {
        id: 6,
        name: "Churrasco a la Parrilla",
        description:
          "Corte jugoso de res al carbón, acompañado de papas rústicas y chimichurri casero.",
        image: u("1600891964092-4316c288032e")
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
        image: u("1628840042765-356cda07504e")
      },
      {
        id: 3,
        name: "Pasta Alfredo",
        description:
          "Pasta italiana con pollo, crema de leche, queso parmesano y especias.",
        image: u("1645112411341-6c4fd023714a")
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
        image: u("1546793665-c74683f339c1")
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
        image: u("1578985545062-69928b1d9587")
      },
      {
        id: 8,
        name: "Donas Glaseadas",
        description:
          "Donas recién horneadas con glaseado de vainilla y toppings de temporada.",
        image: u("1551024601-bec78aea704b")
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
        image: u("1544145945-f90425340c7e")
      },
      {
        id: 10,
        name: "Café Helado",
        description:
          "Espresso intenso servido con hielo, leche cremosa y un toque de caramelo.",
        image: u("1556679343-c7306c1976bc")
      }
    ]
  }
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function MenuFood({ categories = defaultCategories, onSelect }: MenuFood) {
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
      <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 pb-16 pt-6 sm:gap-12 sm:pt-8">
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

            <CardFood foods={cat.foods} onSelect={onSelect} />
          </section>
        ))}
      </div>
    </div>
  );
}

export default MenuFood;