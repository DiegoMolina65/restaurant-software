export interface HeaderProps {
  /** Nombre del restaurante (proveniente de la tabla `restaurants`) */
  restaurantName?: string;
  /** Nombre de la sucursal; opcional por si el restaurante tiene una única sede (`branches`) */
  branchName?: string | null;
  /** Número o identificador de la mesa asociada al código QR (`tables`) */
  tableNumber?: number | string;
  /** Logo opcional del restaurante */
  logoUrl?: string | null;
}

function RestaurantIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-8 w-8 sm:h-10 sm:w-10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
      <path d="M7 2v20" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function TableBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14 14h3v3h-3z" />
      <path d="M20 14v7h-6" />
    </svg>
  );
}

function formatTableLabel(tableNumber: number | string): string {
  const raw = String(tableNumber).trim();
  if (!raw) return "Mesa #--";
  if (/^mesa\b/i.test(raw)) return raw;
  const cleanNumber = raw.replace(/^#+/, "");
  return `Mesa #${cleanNumber}`;
}

function Header({
  restaurantName = "Brasa & Olivo",
  branchName = "Sucursal Centro",
  tableNumber = 13,
  logoUrl = null
}: HeaderProps) {
  const trimmedBranch = branchName?.trim() ?? "";

  return (
    <header className="relative z-30 w-full">
      {/* Bloque principal oscuro (espresso & bronce tostado) para resaltar sobre el menú claro */}
      <div
        className="
          relative overflow-hidden
          bg-linear-to-br from-[#1B140E] via-[#281C11] to-[#3B2613]
          shadow-[0_18px_38px_-10px_rgba(45,26,6,0.42),0_6px_16px_-4px_rgba(166,106,25,0.32)]
        "
      >
        {/* Luces ambientales suaves */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full
            bg-[radial-gradient(circle_at_center,rgba(217,160,74,0.26)_0%,rgba(217,160,74,0)_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full
            bg-[radial-gradient(circle_at_center,rgba(243,217,164,0.22)_0%,rgba(166,106,25,0.12)_45%,rgba(0,0,0,0)_72%)]"
        />

        {/* Filete luminoso superior */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-linear-to-r from-transparent via-[#D9A04A]/60 to-transparent"
        />

        {/* Contenido principal: textos a la izquierda, logo más grande a la derecha */}
        <div className="relative mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 pb-5 pt-5 sm:gap-6 sm:pb-6 sm:pt-7">
          {/* Nombre del restaurante + sucursal arriba, mesa destacada debajo */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <h1
                className="
                  text-[23px] font-extrabold leading-tight tracking-[-0.02em]
                  text-[#FFFDF8]
                  drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]
                  sm:text-[30px]
                "
              >
                {restaurantName}
              </h1>

              {trimmedBranch && (
                <span
                  className="
                    inline-flex items-center gap-1.5
                    rounded-full
                    bg-[#D9A04A]/16
                    px-3 py-0.5
                    text-[12.5px] font-semibold text-[#F6DDA8]
                    ring-1 ring-inset ring-[#D9A04A]/40
                    sm:text-[13.5px]
                  "
                >
                  <LocationIcon />
                  <span>{trimmedBranch}</span>
                </span>
              )}
            </div>

            {/* Sello notorio del número de mesa debajo del nombre */}
            <div className="mt-2.5 flex items-center gap-2.5">
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full
                  bg-linear-to-r from-[#FFF5E1] via-[#FCE8C2] to-[#F4D396]
                  px-3.5 py-1
                  text-[13px] font-bold tracking-[0.01em] text-[#4A2C06]
                  ring-1 ring-[#FFF8EB]/80
                  shadow-[0_6px_18px_-4px_rgba(217,160,74,0.55)]
                  sm:text-[14px]
                "
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#A66A19] shadow-[0_0_0_3px_rgba(166,106,25,0.25)]"
                />
                <TableBadgeIcon />
                <span>{formatTableLabel(tableNumber)}</span>
              </span>
            </div>
          </div>

          {/* Emblema / Logo más grande a la derecha */}
          <div
            className="
              shrink-0 rounded-[22px]
              bg-linear-to-br from-[#F7E0B2] via-[#D9A04A] to-[#8A5A1A]
              p-[1.5px]
              shadow-[0_12px_28px_-6px_rgba(217,160,74,0.55)]
            "
          >
            <div
              className="
                flex h-16 w-16 items-center justify-center overflow-hidden
                rounded-[20.5px]
                bg-linear-to-br from-[#2C1F12] to-[#17110B]
                text-[#F5D79E]
                sm:h-20 sm:w-20
              "
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`Logo de ${restaurantName}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <RestaurantIcon />
              )}
            </div>
          </div>
        </div>

        {/* Cinta metálica dorada de cierre */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-linear-to-r from-[#7A4E14] via-[#F5D79E] to-[#7A4E14]"
        />
      </div>

      {/* Degradado cálido notorio debajo del header que funde hacia el fondo crema del menú */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-4 w-full bg-linear-to-b from-[#D9A04A]/35 via-[#FCE9C5]/60 to-[#FFFCF6] sm:h-5"
      />
    </header>
  );
}

export default Header;
