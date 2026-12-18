export interface FoodExtra {
  id: string;
  name: string;
  price: number;
}

export interface Food {
  id: number;
  name: string;
  description: string;
  image: string;
  price?: number;
  category?: string;
  longDescription?: string;
  prepTime?: string;
  calories?: number;
  servings?: string;
  tag?: string;
  ingredients?: string[];
  allergens?: string[];
  extras?: FoodExtra[];
}

interface CardFoodProps {
  foods?: Food[];
  onSelect?: (food: Food) => void;
  cartQuantities?: Record<number, number>;
}

const defaultFoods: Food[] = [
  {
    id: 1,
    name: "Hamburguesa Especial",
    description:
      "Carne premium a la parrilla, queso cheddar, lechuga fresca y nuestra salsa especial.",
    longDescription:
      "Medallón de 200 g de carne angus asada a las brasas, doble queso cheddar fundido, lechuga crocante, tomate maduro y nuestra salsa ahumada de la casa en pan brioche artesanal tostado con mantequilla.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85",
    price: 14.5,
    category: "Platos fuertes",
    prepTime: "15–20 min",
    calories: 780,
    servings: "1 persona",
    tag: "Más pedido",
    ingredients: [
      "Carne angus 200g",
      "Queso cheddar",
      "Pan brioche",
      "Lechuga orgánica",
      "Tomate",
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
    id: 2,
    name: "Pizza Pepperoni",
    description:
      "Masa artesanal, salsa de tomate natural, mozzarella y pepperoni horneado.",
    longDescription:
      "Masa madre fermentada 48 horas y horneada a la piedra para lograr bordes aireados y crujientes, cubierta con salsa de tomate San Marzano, mozzarella fior di latte y rodajas de pepperoni ligeramente picante.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=85",
    price: 16.0,
    category: "Pizzas y pastas",
    prepTime: "15–20 min",
    calories: 920,
    servings: "Para compartir (8 porciones)",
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
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=85",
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
  },
  {
    id: 4,
    name: "Ensalada César",
    description:
      "Lechuga fresca, pollo a la plancha, queso parmesano y aderezo César.",
    longDescription:
      "Corazones de lechuga romana seleccionados cada mañana, pechuga de pollo marinada en hierbas a la plancha, crutones dorados al ajo, láminas de parmesano y aderezo César clásico preparado al momento.",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=85",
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
  },
  {
    id: 5,
    name: "Lomo Saltado",
    description:
      "Jugosos trozos de carne salteados con cebolla, tomate, papas fritas y arroz.",
    longDescription:
      "Lomo fino de res flameado al wok a fuego alto con cebolla morada crocante, tomate fresco, salsa de soya y vinagre balsámico, servido con papas amarillas doradas y arroz blanco graneado con choclo.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85",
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
  }
];

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 sm:h-4.5 sm:w-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function CardFood({
  foods = defaultFoods,
  onSelect,
  cartQuantities
}: CardFoodProps) {
  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      {foods.map((food, index) => {
        const qtyInCart = cartQuantities?.[food.id] ?? 0;

        return (
          <button
            key={food.id}
            type="button"
            onClick={() => onSelect?.(food)}
            aria-label={`Ver ${food.name}`}
            className="
              group relative flex w-full items-stretch
              gap-3.5 sm:gap-6
              overflow-hidden
              rounded-[28px]
              border border-[#F1E9DA]
              bg-linear-to-br from-white via-white to-[#FDF8EE]
              p-2.5 sm:p-3.5
              text-left
              shadow-[0_1px_2px_rgba(60,40,10,0.04),0_8px_28px_-6px_rgba(120,80,20,0.14)]
              transition-all duration-300 ease-out
              hover:-translate-y-0.5
              hover:border-[#EBD6AE]
              hover:shadow-[0_2px_4px_rgba(60,40,10,0.05),0_16px_36px_-8px_rgba(166,106,25,0.22)]
              active:scale-[0.985]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-amber-400
              focus-visible:ring-offset-2
            "
          >
            {/* Resplandor superior derecho */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full
                bg-[radial-gradient(circle_at_center,rgba(252,233,197,0.85)_0%,rgba(252,233,197,0.4)_42%,rgba(252,233,197,0)_70%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full
                border border-[#F6E3BE]/70
                bg-[radial-gradient(circle_at_center,rgba(255,246,228,0.95)_0%,rgba(255,246,228,0)_72%)]"
            />

            {/* Imagen */}
            <div
              className="
                relative w-29.5 sm:w-37.5 md:w-42
                min-h-35.5 sm:min-h-41
                shrink-0 self-stretch overflow-hidden
                rounded-[22px]
                bg-[#F3ECDD]
                ring-1 ring-inset ring-black/5
                shadow-[0_6px_16px_-6px_rgba(0,0,0,0.25)]
              "
            >
              <img
                src={food.image}
                alt={food.name}
                loading={index < 2 ? "eager" : "lazy"}
                className="
                  absolute inset-0 h-full w-full object-cover
                  transition-transform duration-700 ease-out
                  group-hover:scale-105
                "
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-black/10"
              />

              {food.tag && (
                <span
                  className="
                    absolute left-2 top-2
                    rounded-full
                    bg-[#1B140E]/82 px-2.5 py-0.5
                    text-[10.5px] font-semibold tracking-[0.01em] text-[#F6DDA8]
                    ring-1 ring-[#D9A04A]/40
                    backdrop-blur-xs
                    sm:text-[11px]
                  "
                >
                  {food.tag}
                </span>
              )}

              {qtyInCart > 0 && (
                <span
                  className="
                    absolute bottom-2 left-2
                    inline-flex items-center gap-1
                    rounded-full
                    bg-linear-to-r from-[#FFF5E1] to-[#F4D396]
                    px-2.5 py-0.5
                    text-[11px] font-bold text-[#4A2C06]
                    ring-1 ring-[#D9A04A]/50
                    shadow-[0_4px_12px_-2px_rgba(27,20,14,0.45)]
                  "
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#A66A19]"
                  />
                  {qtyInCart} en pedido
                </span>
              )}
            </div>

            {/* Información */}
            <div
              className="
                relative flex min-w-0 flex-1
                flex-col justify-center
                py-1.5 sm:py-2
              "
            >
              <h3
                className="
                  text-[18px] sm:text-[23px]
                  font-bold tracking-[-0.02em]
                  leading-[1.15]
                  text-[#1F1B16]
                  line-clamp-2
                "
              >
                {food.name}
              </h3>

              {/* Acento */}
              <span
                aria-hidden="true"
                className="mb-2 mt-2.5 block h-0.75 w-9 rounded-full bg-linear-to-r from-[#D9A04A] to-[#F3D9A4] sm:mb-2.5 sm:mt-3"
              />

              <p
                className="
                  text-[13px] sm:text-[15px]
                  leading-[1.55]
                  text-[#6A645B]
                  line-clamp-3
                "
              >
                {food.description}
              </p>

              {typeof food.price === "number" && (
                <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:mt-3">
                  <span className="text-[16px] font-extrabold tracking-[-0.02em] text-[#1F1B16] sm:text-[18px]">
                    {formatPrice(food.price)}
                  </span>
                  {food.prepTime && (
                    <span className="text-[11.5px] font-medium text-[#8A5A1A] sm:text-xs">
                      · {food.prepTime}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Botón circular */}
            <div
              className="
                relative flex h-10 w-10 sm:h-12 sm:w-12
                shrink-0 items-center justify-center
                self-end
                rounded-full
                bg-[#FFF3DE]
                text-[#A66A19]
                ring-1 ring-inset ring-[#F3DDB3]
                transition-all duration-300
                group-hover:bg-[#A66A19]
                group-hover:text-white
                group-hover:ring-[#A66A19]
                group-hover:translate-x-0.5
              "
            >
              <ChevronIcon />
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default CardFood;