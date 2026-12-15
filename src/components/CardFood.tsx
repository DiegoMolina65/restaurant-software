export interface Food {
  id: number;
  name: string;
  description: string;
  image: string;
}

interface CardFoodProps {
  foods?: Food[];
  onSelect?: (food: Food) => void;
}

const defaultFoods: Food[] = [
  {
    id: 1,
    name: "Hamburguesa Especial",
    description:
      "Carne premium a la parrilla, queso cheddar, lechuga fresca y nuestra salsa especial.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 2,
    name: "Pizza Pepperoni",
    description:
      "Masa artesanal, salsa de tomate natural, mozzarella y pepperoni horneado.",
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    description:
      "Pasta italiana con pollo, crema de leche, queso parmesano y especias.",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 4,
    name: "Ensalada César",
    description:
      "Lechuga fresca, pollo a la plancha, queso parmesano y aderezo César.",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=500&q=85"
  },
  {
    id: 5,
    name: "Lomo Saltado",
    description:
      "Jugosos trozos de carne salteados con cebolla, tomate, papas fritas y arroz.",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=85"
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

function CardFood({ foods = defaultFoods, onSelect }: CardFoodProps) {
  return (
    <div className="flex w-full flex-col gap-4 sm:gap-5">
      {foods.map((food, index) => (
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
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-transparent"
            />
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
              className="mb-2 mt-2.5 block h-0.75 w-9 rounded-full bg-linear-to-r from-[#D9A04A] to-[#F3D9A4] sm:mb-3 sm:mt-3"
            />

            <p
              className="
                text-[13px] sm:text-[15px]
                leading-[1.6]
                text-[#6A645B]
                line-clamp-4
              "
            >
              {food.description}
            </p>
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
      ))}
    </div>
  );
}

export default CardFood;