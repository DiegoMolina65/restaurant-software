import { useEffect, useState } from "react";
import type { Food, FoodExtra } from "./CardFood";

export interface AddToCartPayload {
  food: Food;
  quantity: number;
  extras: FoodExtra[];
  notes: string;
}

export interface FoodDetailProps {
  food: Food | null;
  onClose: () => void;
  onAddToCart: (payload: AddToCartPayload) => void;
}

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function FlameIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  );
}

function ServingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 17h18" />
      <path d="M5 17a7 7 0 0 1 14 0" />
      <path d="M12 7V5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  );
}

function BagPlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4.5 w-4.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8h12l1 12H5L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <path d="M12 11v6" />
      <path d="M9 14h6" />
    </svg>
  );
}

interface FoodDetailContentProps {
  food: Food;
  onClose: () => void;
  onAddToCart: (payload: AddToCartPayload) => void;
}

function FoodDetailContent({
  food,
  onClose,
  onAddToCart
}: FoodDetailContentProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const basePrice = food.price ?? 0;
  const selectedExtras = (food.extras ?? []).filter((extra) =>
    selectedExtraIds.includes(extra.id)
  );
  const extrasTotal = selectedExtras.reduce((sum, e) => sum + e.price, 0);
  const unitPrice = basePrice + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const toggleExtra = (id: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    onAddToCart({
      food,
      quantity,
      extras: selectedExtras,
      notes: notes.trim()
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="food-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5"
    >
      {/* Fondo oscuro difuminado */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="animate-fade-in fixed inset-0 bg-[#1B140E]/65 backdrop-blur-xs"
      />

      {/* Pantalla / contenedor de detalle */}
      <div
        className="
          animate-sheet-up relative z-10 flex h-dvh w-full flex-col overflow-hidden
          bg-[#FFFCF6]
          shadow-[0_28px_70px_-14px_rgba(27,20,14,0.65)]
          sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-[32px]
          sm:ring-1 sm:ring-[#D9A04A]/35
        "
      >
        {/* Área con scroll (hero + contenido) */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Hero con imagen */}
          <div className="relative h-64 w-full shrink-0 overflow-hidden bg-[#281C11] sm:h-80">
            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#1B140E]/85 via-[#1B140E]/20 to-[#1B140E]/50"
            />

            {/* Barra superior flotante */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
              <button
                type="button"
                onClick={onClose}
                className="
                  inline-flex items-center gap-1.5 rounded-full
                  bg-[#1B140E]/75 px-3.5 py-2
                  text-[13px] font-semibold text-[#FFFDF8]
                  ring-1 ring-[#D9A04A]/40 backdrop-blur-md
                  transition-colors duration-200
                  hover:bg-[#1B140E]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400
                "
              >
                <ArrowLeftIcon />
                <span>Volver</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del producto"
                className="
                  flex h-9 w-9 items-center justify-center rounded-full
                  bg-[#1B140E]/75 text-[#FFFDF8]
                  ring-1 ring-[#D9A04A]/40 backdrop-blur-md
                  transition-colors duration-200
                  hover:bg-[#1B140E]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400
                "
              >
                <CloseIcon />
              </button>
            </div>

            {/* Etiquetas sobre la imagen */}
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 px-5 pb-4 sm:px-7 sm:pb-5">
              {food.category && (
                <span
                  className="
                    inline-flex items-center rounded-full
                    bg-linear-to-r from-[#FFF5E1] via-[#FCE8C2] to-[#F4D396]
                    px-3 py-1
                    text-[11.5px] font-bold tracking-[0.01em] text-[#4A2C06]
                    ring-1 ring-[#FFF8EB]/70
                    shadow-[0_4px_14px_-2px_rgba(27,20,14,0.45)]
                  "
                >
                  {food.category}
                </span>
              )}

              {food.tag && (
                <span
                  className="
                    inline-flex items-center rounded-full
                    bg-[#1B140E]/80 px-3 py-1
                    text-[11.5px] font-semibold text-[#F6DDA8]
                    ring-1 ring-[#D9A04A]/45 backdrop-blur-xs
                  "
                >
                  {food.tag}
                </span>
              )}
            </div>
          </div>

          {/* Cinta dorada divisoria */}
          <div
            aria-hidden="true"
            className="h-[3px] w-full bg-linear-to-r from-[#7A4E14] via-[#F5D79E] to-[#7A4E14]"
          />

          {/* Contenido detallado */}
          <div className="relative px-5 pb-8 pt-6 sm:px-7 sm:pt-7">
            {/* Resplandor decorativo cálido */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-12 h-52 w-52 rounded-full
                bg-[radial-gradient(circle_at_center,rgba(252,233,197,0.65)_0%,rgba(252,233,197,0)_70%)]"
            />

            {/* Título y precio */}
            <div className="relative flex items-start justify-between gap-4">
              <h2
                id="food-detail-title"
                className="text-[24px] font-extrabold leading-tight tracking-[-0.02em] text-[#1F1B16] sm:text-[30px]"
              >
                {food.name}
              </h2>

              <div className="shrink-0 text-right">
                <span className="block text-[22px] font-extrabold tracking-[-0.02em] text-[#A66A19] sm:text-[26px]">
                  {formatPrice(basePrice)}
                </span>
                {extrasTotal > 0 && (
                  <span className="block text-[11.5px] font-semibold text-[#8A5A1A]">
                    +{formatPrice(extrasTotal)} extras
                  </span>
                )}
              </div>
            </div>

            {/* Acento dorado */}
            <span
              aria-hidden="true"
              className="mb-4 mt-3 block h-1 w-12 rounded-full bg-linear-to-r from-[#D9A04A] to-[#F3D9A4]"
            />

            {/* Metadatos rápidos */}
            {(food.prepTime || food.servings || food.calories) && (
              <div className="mb-5 flex flex-wrap gap-2">
                {food.prepTime && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DE] px-3 py-1.5 text-xs font-semibold text-[#8A5A1A] ring-1 ring-inset ring-[#F3DDB3]">
                    <ClockIcon />
                    {food.prepTime}
                  </span>
                )}
                {food.servings && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DE] px-3 py-1.5 text-xs font-semibold text-[#8A5A1A] ring-1 ring-inset ring-[#F3DDB3]">
                    <ServingIcon />
                    {food.servings}
                  </span>
                )}
                {food.calories && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3DE] px-3 py-1.5 text-xs font-semibold text-[#8A5A1A] ring-1 ring-inset ring-[#F3DDB3]">
                    <FlameIcon />
                    {food.calories} kcal
                  </span>
                )}
              </div>
            )}

            {/* Descripción ampliada */}
            <p className="text-[14.5px] leading-[1.7] text-[#575148] sm:text-[15.5px]">
              {food.longDescription ?? food.description}
            </p>

            {/* Ingredientes */}
            {food.ingredients && food.ingredients.length > 0 && (
              <section className="mt-6">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#8A5A1A]">
                  Ingredientes principales
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {food.ingredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="rounded-full border border-[#F1E9DA] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#3D372F] shadow-[0_1px_2px_rgba(60,40,10,0.04)]"
                    >
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Alérgenos */}
            {food.allergens && food.allergens.length > 0 && (
              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#F3DDB3] bg-[#FFF8EB] px-4 py-3 text-[13px] text-[#7A4E14]">
                <AlertIcon />
                <p className="leading-snug">
                  <span className="font-bold">Alérgenos:</span>{" "}
                  {food.allergens.join(", ")}.
                </p>
              </div>
            )}

            {/* Adicionales / Extras */}
            {food.extras && food.extras.length > 0 && (
              <section className="mt-7">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#8A5A1A]">
                    Personaliza tu plato
                  </h3>
                  <span className="text-xs font-medium text-[#8A7F72]">
                    Opcional
                  </span>
                </div>

                <div className="mt-3 flex flex-col gap-2.5">
                  {food.extras.map((extra) => {
                    const checked = selectedExtraIds.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleExtra(extra.id)}
                        className={`
                          flex w-full items-center justify-between gap-3 rounded-2xl
                          border px-4 py-3 text-left transition-all duration-200
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400
                          ${
                            checked
                              ? "border-[#D9A04A] bg-[#FFF6E5] shadow-[0_6px_18px_-8px_rgba(166,106,25,0.35)]"
                              : "border-[#F1E9DA] bg-white hover:border-[#EBD6AE]"
                          }
                        `}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`
                              flex h-5 w-5 shrink-0 items-center justify-center rounded-md
                              transition-colors duration-200
                              ${
                                checked
                                  ? "bg-[#A66A19] text-white"
                                  : "border border-[#DFC9A1] bg-[#FFFCF6] text-transparent"
                              }
                            `}
                          >
                            <CheckIcon />
                          </span>
                          <span className="text-[14px] font-semibold text-[#1F1B16]">
                            {extra.name}
                          </span>
                        </div>
                        <span className="shrink-0 text-[13.5px] font-bold text-[#A66A19]">
                          +{formatPrice(extra.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Notas especiales */}
            <section className="mt-7">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="food-detail-notes"
                  className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#8A5A1A]"
                >
                  Indicaciones para cocina
                </label>
                <span className="text-xs text-[#8A7F72]">
                  {notes.length}/180
                </span>
              </div>
              <textarea
                id="food-detail-notes"
                rows={2}
                maxLength={180}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. sin cebolla, término medio, salsa aparte..."
                className="
                  mt-2.5 w-full resize-none rounded-2xl
                  border border-[#F1E9DA] bg-white px-4 py-3
                  text-[14px] text-[#1F1B16] placeholder:text-[#A49B8E]
                  shadow-[0_1px_2px_rgba(60,40,10,0.03)]
                  transition-colors duration-200
                  focus:border-[#D9A04A] focus:outline-none focus:ring-2 focus:ring-[#D9A04A]/25
                "
              />
            </section>
          </div>
        </div>

        {/* Barra inferior fija de cantidad y agregar al carrito */}
        <div
          className="
            shrink-0 border-t border-[#F1E9DA]
            bg-[#FFFCF6]/95 px-4 py-3.5 backdrop-blur-md
            shadow-[0_-10px_28px_-12px_rgba(60,40,10,0.16)]
            sm:px-7 sm:py-4
          "
        >
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Selector de cantidad */}
            <div
              aria-label="Cantidad"
              className="
                inline-flex items-center gap-1 rounded-full
                bg-[#FFF3DE] p-1
                ring-1 ring-inset ring-[#F3DDB3]
              "
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Disminuir cantidad"
                className="
                  flex h-9 w-9 items-center justify-center rounded-full
                  text-lg font-bold text-[#8A5A1A]
                  transition-colors hover:bg-[#FCE9C5]
                  disabled:cursor-not-allowed disabled:opacity-40
                "
              >
                −
              </button>
              <span className="min-w-7 text-center text-[15px] font-extrabold text-[#1F1B16]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Aumentar cantidad"
                className="
                  flex h-9 w-9 items-center justify-center rounded-full
                  text-lg font-bold text-[#8A5A1A]
                  transition-colors hover:bg-[#FCE9C5]
                "
              >
                +
              </button>
            </div>

            {/* Botón principal Agregar al pedido */}
            <button
              type="button"
              onClick={handleSubmit}
              className="
                flex flex-1 items-center justify-between gap-2 rounded-full
                bg-linear-to-r from-[#1B140E] via-[#281C11] to-[#3B2613]
                px-5 py-3 text-[14px] font-bold text-[#FFFDF8]
                ring-1 ring-[#D9A04A]/45
                shadow-[0_12px_26px_-8px_rgba(45,26,6,0.55),0_4px_14px_-4px_rgba(166,106,25,0.35)]
                transition-all duration-200
                hover:brightness-110
                active:scale-[0.985]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
                sm:px-6 sm:text-[15px]
              "
            >
              <span className="inline-flex items-center gap-2">
                <BagPlusIcon />
                <span>Agregar al pedido</span>
              </span>
              <span
                className="
                  rounded-full
                  bg-linear-to-r from-[#FFF5E1] via-[#FCE8C2] to-[#F4D396]
                  px-3 py-0.5 text-[13px] font-extrabold text-[#4A2C06]
                "
              >
                {formatPrice(totalPrice)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodDetail({ food, onClose, onAddToCart }: FoodDetailProps) {
  if (!food) return null;

  return (
    <FoodDetailContent
      key={food.id}
      food={food}
      onClose={onClose}
      onAddToCart={onAddToCart}
    />
  );
}

export default FoodDetail;
