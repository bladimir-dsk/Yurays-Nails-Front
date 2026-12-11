import { Typography } from "antd";
import { Sparkles, ShoppingBag, Wallet, BarChart3 } from "lucide-react";
import { LoginForm } from "@/features/auth/LoginForm";

const { Title, Text } = Typography;

const FEATURES = [
  { icon: ShoppingBag, label: "Ventas y catálogo de productos" },
  { icon: Wallet, label: "Control de caja en tiempo real" },
  { icon: BarChart3, label: "Reportes y estadísticas" },
];

export function LoginPage() {
  return (
    <div className="flex min-h-screen bg-nail-50 dark:bg-nail-950">
      {/* Panel de marca */}
      <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-nail-950 via-nail-900 to-nail-700 lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        {/* Decoración: brillo radial + puntos */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #f2d2e0 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-nail-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-nail-400/20 blur-3xl" />
        {/* Gota decorativa */}
        <div className="pointer-events-none absolute top-24 right-16 h-10 w-10 rotate-45 rounded-b-full rounded-tl-full bg-nail-300/40" />
        <div className="pointer-events-none absolute bottom-40 left-20 h-6 w-6 rounded-full bg-nail-300/30" />

        <div className="relative flex items-center gap-3">
          <img
            src="/YNS.png"
            alt="Yuray's Nails"
            className="h-14 w-14 rounded-2xl bg-white/10 object-contain p-1.5 backdrop-blur"
          />
          <div>
            <p className="font-display text-xl font-semibold tracking-wide text-white">
              Yuray's Nails
            </p>
            <p className="text-xs uppercase tracking-[0.25em] text-nail-300">
              Nail Studio
            </p>
          </div>
        </div>

        <div className="relative">
          <Sparkles className="mb-6 h-8 w-8 text-nail-300" />
          <Title
            level={1}
            className="!mb-4 !font-display !text-4xl !font-semibold !leading-tight !text-white xl:!text-5xl"
          >
            Belleza que se vende,
            <br />
            <span className="italic text-nail-300">gestionada con estilo.</span>
          </Title>
          <Text className="block max-w-md text-base text-nail-200/80">
            El punto de venta diseñado para tu estudio de uñas: rápido, elegante
            y siempre bajo control.
          </Text>

          <ul className="mt-10 space-y-4">
            {FEATURES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-nail-200 backdrop-blur">
                  <Icon size={17} />
                </span>
                <span className="text-sm font-medium text-nail-100">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-nail-300/70">
          © {new Date().getFullYear()} Yuray's Nails · Punto de venta
        </p>
      </div>

      {/* Panel del formulario */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-10 sm:px-8">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-nail-200/50 blur-3xl dark:bg-nail-800/30" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-nail-300/40 blur-3xl dark:bg-nail-700/20" />

        <div className="relative w-full max-w-md">
          {/* Marca visible solo en móvil */}
          <div className="mb-8 flex flex-col items-center text-center lg:hidden">
            <img
              src="/YNS.png"
              alt="Yuray's Nails"
              className="mb-4 h-16 w-16 rounded-2xl bg-nail-100 object-contain p-2 dark:bg-nail-800"
            />
            <Title
              level={3}
              className="!mb-1 !font-display !text-2xl !text-nail-900 dark:!text-nail-50"
            >
              Yuray's Nails
            </Title>
            <Text className="text-nail-500 dark:text-nail-300">
              Punto de venta
            </Text>
            <Title
              level={4}
              className="!mb-0 !mt-4 !font-display !text-xl !text-nail-900 dark:!text-nail-50"
            >
              Inicia sesión
            </Title>
          </div>

          <div className="rounded-3xl border border-nail-200/70 bg-white/90 p-8 shadow-2xl shadow-nail-900/10 backdrop-blur-sm sm:p-10 dark:border-nail-800/60 dark:bg-nail-900/70 dark:shadow-black/40">
            <div className="mb-8 hidden text-center lg:block">
              <Title
                level={3}
                className="!mb-1 !font-display !text-3xl !text-nail-900 dark:!text-nail-50"
              >
                Bienvenido de nuevo
              </Title>
              <Text className="text-nail-500 dark:text-nail-300">
                Inicia sesión para continuar
              </Text>
            </div>

            <LoginForm />

            <p className="mt-8 text-center text-xs text-nail-400 dark:text-nail-500">
              © {new Date().getFullYear()} Yuray's Nails · Todos los derechos
              reservados
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
