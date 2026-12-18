import { useEffect, useState } from "react";
import type { Food, FoodExtra } from "./CardFood";

export interface CartItem {
  key: string;
  food: Food;
  quantity: number;
  extras: FoodExtra[];
  notes: string;
}

export interface CartProps {
  items: CartItem[];
  tableNumber?: number | string;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface ConfirmedSnapshot {
  totalItems: number;
  totalPrice: number;
}

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function formatTableLabel(tableNumber: number | string): string {
  const raw = String(tableNumber).trim();
  if (!raw) return "Mesa #--";
  if (/^mesa\b/i.test(raw)) return raw;
  return `Mesa #${raw.replace(/^#+/, "")}`;
}

function getItemUnitPrice(item: CartItem): number {
  const base = item.food.price ?? 0;
  const extrasSum = item.extras.reduce((sum, extra) => sum + extra.price, 0);
  return base + extrasSum;
}

function ShoppingBagIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 8h12l1.2 12.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m18 15-6-6-6 6" />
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

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function CheckCircleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-10 w-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.3 2.3 4.7-5.1" />
    </svg>
  );
}

function Cart({
  items,
  tableNumber = 13,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedSnapshot | null>(null);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + getItemUnitPrice(item) * item.quantity,
    0
  );

  const drawerVisible = isOpen && (items.length > 0 || confirmed !== null);

  useEffect(() => {
    if (!drawerVisible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setConfirmed(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerVisible]);

  const handleCloseDrawer = () => {
    setIsOpen(false);
    setConfirmed(null);
  };

  const handleConfirmOrder = () => {
    setConfirmed({ totalItems, totalPrice });
    onClearCart();
  };

  const handleUpdateItemQuantity = (item: CartItem, delta: number) => {
    if (delta < 0 && items.length === 1 && item.quantity + delta <= 0) {
      setIsOpen(false);
    }
    onUpdateQuantity(item.key, delta);
  };

  const handleRemoveCartItem = (key: string) => {
    if (items.length === 1) {
      setIsOpen(false);
    }
    onRemoveItem(key);
  };

  if (items.length === 0 && !confirmed) {
    return null;
  }

  return (
    <>
      {/* Barra flotante inferior del carrito (estilo tienda) */}
      {items.length > 0 && !drawerVisible && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-3.5 sm:px-4 sm:pb-5">
          <div className="pointer-events-auto mx-auto max-w-3xl">
            <button
              type="button"
              onClick={() => {
                setConfirmed(null);
                setIsOpen(true);
              }}
              aria-label={`Abrir carrito con ${totalItems} ${
                totalItems === 1 ? "producto" : "productos"
              }, total ${formatPrice(totalPrice)}`}
              className="
                animate-cart-bar group relative w-full overflow-hidden
                rounded-[24px]
                bg-linear-to-r from-[#1B140E] via-[#281C11] to-[#3B2613]
                text-left
                ring-1 ring-[#D9A04A]/45
                shadow-[0_18px_40px_-8px_rgba(27,20,14,0.58),0_6px_18px_-4px_rgba(166,106,25,0.38)]
                transition-all duration-300 ease-out
                hover:-translate-y-0.5 hover:ring-[#F5D79E]/70
                active:scale-[0.988]
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
              "
            >
              {/* Filete luminoso superior */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-linear-to-r from-transparent via-[#F5D79E]/70 to-transparent"
              />

              {/* Luz ambiental cálida */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-44 rounded-full
                  bg-[radial-gradient(circle_at_center,rgba(217,160,74,0.28)_0%,rgba(217,160,74,0)_70%)]"
              />

              <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5">
                {/* Izquierda: ícono con contador y resumen */}
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative shrink-0">
                    <div
                      className="
                        flex h-11 w-11 items-center justify-center rounded-[15px]
                        bg-linear-to-br from-[#2F2113] to-[#17110B]
                        text-[#F5D79E]
                        ring-1 ring-[#D9A04A]/50
                        shadow-[0_6px_16px_-4px_rgba(217,160,74,0.4)]
                        sm:h-12 sm:w-12
                      "
                    >
                      <ShoppingBagIcon className="h-5 w-5 sm:h-5.5 sm:w-5.5" />
                    </div>
                    <span
                      className="
                        absolute -right-1.5 -top-1.5 flex h-5.5 min-w-5.5 items-center justify-center
                        rounded-full
                        bg-linear-to-r from-[#FFF5E1] via-[#FCE8C2] to-[#F4D396]
                        px-1.5 text-[11px] font-extrabold text-[#4A2C06]
                        ring-2 ring-[#231910]
                      "
                    >
                      {totalItems}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-extrabold tracking-[-0.01em] text-[#FFFDF8] sm:text-[16px]">
                      Ver mi carrito
                    </p>
                    <p className="truncate text-[12px] font-medium text-[#F6DDA8]/85 sm:text-[13px]">
                      {totalItems} {totalItems === 1 ? "producto" : "productos"}{" "}
                      · {formatTableLabel(tableNumber)}
                    </p>
                  </div>
                </div>

                {/* Derecha: total destacado + indicador desplegable */}
                <div className="flex shrink-0 items-center gap-2.5">
                  <span
                    className="
                      inline-flex items-center gap-1.5 rounded-full
                      bg-linear-to-r from-[#FFF5E1] via-[#FCE8C2] to-[#F4D396]
                      px-3.5 py-1.5
                      text-[14px] font-extrabold tracking-[-0.01em] text-[#4A2C06]
                      ring-1 ring-[#FFF8EB]/80
                      shadow-[0_6px_18px_-4px_rgba(217,160,74,0.55)]
                      transition-transform duration-200
                      group-hover:scale-[1.03]
                      sm:px-4 sm:py-2 sm:text-[15px]
                    "
                  >
                    <span>{formatPrice(totalPrice)}</span>
                    <ChevronUpIcon />
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Panel desplegable del carrito (bottom sheet) */}
      {drawerVisible && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          className="fixed inset-0 z-50 flex items-end justify-center sm:p-4"
        >
          {/* Fondo oscuro */}
          <div
            onClick={handleCloseDrawer}
            aria-hidden="true"
            className="animate-fade-in fixed inset-0 bg-[#1B140E]/65 backdrop-blur-xs"
          />

          {/* Contenedor del panel */}
          <div
            className="
              animate-sheet-up relative z-10 flex max-h-[86dvh] w-full max-w-3xl flex-col
              overflow-hidden rounded-t-[30px] bg-[#FFFCF6]
              shadow-[0_-18px_50px_-10px_rgba(27,20,14,0.55)]
              ring-1 ring-[#D9A04A]/35
              sm:rounded-[30px]
            "
          >
            {/* Cabecera oscura estilo Header */}
            <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-[#1B140E] via-[#281C11] to-[#3B2613]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full
                  bg-[radial-gradient(circle_at_center,rgba(217,160,74,0.28)_0%,rgba(217,160,74,0)_70%)]"
              />

              {/* Manija decorativa */}
              <div className="flex justify-center pt-2.5">
                <span
                  aria-hidden="true"
                  className="h-1 w-11 rounded-full bg-[#D9A04A]/45"
                />
              </div>

              <div className="relative flex items-center justify-between gap-3 px-5 pb-4 pt-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-10 w-10 items-center justify-center rounded-[14px]
                      bg-linear-to-br from-[#2F2113] to-[#17110B]
                      text-[#F5D79E] ring-1 ring-[#D9A04A]/45
                    "
                  >
                    <ShoppingBagIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2
                      id="cart-drawer-title"
                      className="text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-[#FFFDF8] sm:text-[22px]"
                    >
                      {confirmed ? "Pedido confirmado" : "Tu carrito"}
                    </h2>
                    <p className="mt-0.5 text-[12.5px] font-medium text-[#F6DDA8]/85">
                      {formatTableLabel(tableNumber)}
                      {!confirmed && (
                        <>
                          {" "}
                          · {totalItems}{" "}
                          {totalItems === 1 ? "producto" : "productos"}
                        </>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!confirmed && items.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onClearCart();
                        setIsOpen(false);
                      }}
                      className="
                        rounded-full bg-[#D9A04A]/15 px-3 py-1.5
                        text-xs font-semibold text-[#F6DDA8]
                        ring-1 ring-inset ring-[#D9A04A]/35
                        transition-colors hover:bg-[#D9A04A]/25
                      "
                    >
                      Vaciar
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    aria-label="Cerrar carrito"
                    className="
                      flex h-9 w-9 items-center justify-center rounded-full
                      bg-[#FFFDF8]/10 text-[#FFFDF8]
                      ring-1 ring-[#D9A04A]/35
                      transition-colors hover:bg-[#FFFDF8]/20
                    "
                  >
                    <CloseIcon />
                  </button>
                </div>
              </div>

              {/* Cinta dorada de cierre */}
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-linear-to-r from-[#7A4E14] via-[#F5D79E] to-[#7A4E14]"
              />
            </div>

            {/* Contenido del drawer */}
            {confirmed ? (
              <div className="flex flex-col items-center px-6 py-10 text-center sm:py-12">
                <div
                  className="
                    flex h-18 w-18 items-center justify-center rounded-full
                    bg-linear-to-br from-[#FFF5E1] to-[#F4D396]
                    text-[#8A5A1A]
                    ring-1 ring-[#D9A04A]/50
                    shadow-[0_12px_28px_-8px_rgba(166,106,25,0.4)]
                  "
                >
                  <CheckCircleIcon />
                </div>

                <h3 className="mt-5 text-[22px] font-extrabold tracking-[-0.02em] text-[#1F1B16] sm:text-[25px]">
                  ¡Pedido enviado a cocina!
                </h3>
                <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#6A645B] sm:text-[15px]">
                  Recibimos tu orden de{" "}
                  <span className="font-bold text-[#1F1B16]">
                    {confirmed.totalItems}{" "}
                    {confirmed.totalItems === 1 ? "producto" : "productos"}
                  </span>{" "}
                  por{" "}
                  <span className="font-bold text-[#A66A19]">
                    {formatPrice(confirmed.totalPrice)}
                  </span>{" "}
                  para <span className="font-bold text-[#1F1B16]">{formatTableLabel(tableNumber)}</span>.
                  Pronto lo llevaremos a tu mesa.
                </p>

                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="
                    mt-7 rounded-full
                    bg-[#A66A19] px-7 py-3
                    text-[14px] font-bold text-white
                    shadow-[0_10px_22px_-8px_rgba(166,106,25,0.6)]
                    transition-all hover:bg-[#8E5914] active:scale-[0.98]
                  "
                >
                  Seguir viendo el menú
                </button>
              </div>
            ) : (
              <>
                {/* Lista de productos en el carrito */}
                <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 sm:py-5">
                  <ul className="flex flex-col gap-3.5">
                    {items.map((item) => {
                      const unitPrice = getItemUnitPrice(item);
                      const lineTotal = unitPrice * item.quantity;

                      return (
                        <li
                          key={item.key}
                          className="
                            flex items-start gap-3.5 rounded-[22px]
                            border border-[#F1E9DA]
                            bg-linear-to-br from-white via-white to-[#FDF8EE]
                            p-3
                            shadow-[0_1px_2px_rgba(60,40,10,0.04),0_6px_20px_-8px_rgba(120,80,20,0.14)]
                            sm:gap-4 sm:p-3.5
                          "
                        >
                          {/* Miniatura */}
                          <div className="h-18 w-18 shrink-0 overflow-hidden rounded-[16px] bg-[#F3ECDD] ring-1 ring-inset ring-black/5 sm:h-20 sm:w-20">
                            <img
                              src={item.food.image}
                              alt={item.food.name}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          {/* Detalles del item */}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[15.5px] font-bold leading-snug tracking-[-0.01em] text-[#1F1B16] sm:text-[17px]">
                                {item.food.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => handleRemoveCartItem(item.key)}
                                aria-label={`Eliminar ${item.food.name} del carrito`}
                                className="
                                  shrink-0 rounded-full p-1.5 text-[#9A8F80]
                                  transition-colors hover:bg-[#FFF3DE] hover:text-[#A66A19]
                                "
                              >
                                <TrashIcon />
                              </button>
                            </div>

                            {item.extras.length > 0 && (
                              <p className="mt-1 text-[12px] font-medium text-[#8A5A1A]">
                                + {item.extras.map((e) => e.name).join(", ")}
                              </p>
                            )}

                            {item.notes && (
                              <p className="mt-1 rounded-lg bg-[#FFF8EB] px-2.5 py-1 text-[12px] italic text-[#7A5B2A] ring-1 ring-inset ring-[#F3DDB3]/70">
                                “{item.notes}”
                              </p>
                            )}

                            <div className="mt-3 flex items-center justify-between gap-2">
                              {/* Stepper de cantidad */}
                              <div className="inline-flex items-center gap-1 rounded-full bg-[#FFF3DE] p-0.5 ring-1 ring-inset ring-[#F3DDB3]">
                                <button
                                  type="button"
                                  onClick={() => handleUpdateItemQuantity(item, -1)}
                                  aria-label={`Disminuir cantidad de ${item.food.name}`}
                                  className="
                                    flex h-7 w-7 items-center justify-center rounded-full
                                    text-base font-bold text-[#8A5A1A]
                                    transition-colors hover:bg-[#FCE9C5]
                                  "
                                >
                                  −
                                </button>
                                <span className="min-w-6 text-center text-[13.5px] font-extrabold text-[#1F1B16]">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateItemQuantity(item, 1)}
                                  aria-label={`Aumentar cantidad de ${item.food.name}`}
                                  className="
                                    flex h-7 w-7 items-center justify-center rounded-full
                                    text-base font-bold text-[#8A5A1A]
                                    transition-colors hover:bg-[#FCE9C5]
                                  "
                                >
                                  +
                                </button>
                              </div>

                              {/* Subtotal de la línea */}
                              <div className="text-right">
                                <span className="block text-[15.5px] font-extrabold tracking-[-0.01em] text-[#1F1B16] sm:text-[16.5px]">
                                  {formatPrice(lineTotal)}
                                </span>
                                {item.quantity > 1 && (
                                  <span className="block text-[11px] text-[#8A7F72]">
                                    {formatPrice(unitPrice)} c/u
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Resumen y botón de confirmar */}
                <div className="shrink-0 border-t border-[#F1E9DA] bg-white px-5 py-4 shadow-[0_-10px_28px_-14px_rgba(60,40,10,0.18)] sm:px-6 sm:py-5">
                  <div className="space-y-1.5 text-[13.5px] text-[#6A645B]">
                    <div className="flex items-center justify-between">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#1F1B16]">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Servicio en mesa</span>
                      <span className="font-semibold text-[#8A5A1A]">
                        Incluido
                      </span>
                    </div>
                  </div>

                  <div className="my-3 h-px w-full bg-linear-to-r from-[#EBD6AE] via-[#F1E9DA] to-transparent" />

                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-[16px] font-bold text-[#1F1B16]">
                      Total a pagar
                    </span>
                    <span className="text-[22px] font-extrabold tracking-[-0.02em] text-[#A66A19]">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmOrder}
                    className="
                      flex w-full items-center justify-center gap-2.5 rounded-full
                      bg-linear-to-r from-[#1B140E] via-[#281C11] to-[#3B2613]
                      px-6 py-3.5 text-[15px] font-bold text-[#FFFDF8]
                      ring-1 ring-[#D9A04A]/45
                      shadow-[0_14px_28px_-8px_rgba(45,26,6,0.55),0_4px_14px_-4px_rgba(166,106,25,0.35)]
                      transition-all duration-200
                      hover:brightness-110 active:scale-[0.988]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2
                    "
                  >
                    <span>Confirmar pedido</span>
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
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Cart;
