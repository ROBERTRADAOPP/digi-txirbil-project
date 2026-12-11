import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Factory,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Home() {
  const sectores = [
    "Eólico",
    "Ferroviario",
    "Aeronáutico",
    "Hidráulico",
    "Sanitario",
  ];

  const maquinas = [
    ["TC-01", "Torno CNC 2 ejes"],
    ["TC-02", "Torno CNC motorizado"],
    ["TC-03", "Cabezal móvil"],
    ["CM-01", "Mecanizado vertical 3 ejes"],
    ["CM-02", "Mecanizado vertical 3 ejes"],
    ["CM-03", "Mecanizado 5 ejes"],
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />

      <section className="relative isolate overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,hsl(var(--secondary))_0%,hsl(var(--background))_55%,hsl(var(--accent)/0.12)_100%)]" />
        <div className="mx-auto grid min-h-[520px] max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
              <Factory size={14} />
              Mecanizado de precisión desde 1994
            </div>
            <h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              El estado de la planta,
              <span className="block text-primary">visible de un vistazo.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Producción, calidad y mantenimiento reunidos en una plataforma
              diseñada para tomar mejores decisiones en el taller.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 px-6">
                <Link href="/protected">
                  Acceso a planta
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6">
                <Link href="#plantilla">Conocer TXIRBIL</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-2xl border bg-card shadow-2xl">
              <div className="flex items-center justify-between border-b px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Estado de planta
                  </p>
                  <p className="mt-1 font-semibold">Turno de mañana · Datos de demostración</p>
                </div>
                <span className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Operativa
                </span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-border">
                {[
                  ["OEE", "78,4 %", "8 máquinas"],
                  ["OTD", "91,2 %", "+2,1 p.p."],
                  ["Paradas", "34 h", "Este mes"],
                  ["Rechazo", "2,6 %", "-0,4 p.p."],
                ].map(([label, value, detail]) => (
                  <div key={label} className="bg-card p-5">
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="mt-2 text-2xl font-bold">{value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="plantilla" className="mx-auto w-full max-w-6xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              La empresa
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Precisión para fabricar piezas críticas
            </h2>
          </div>
          <p className="text-lg leading-8 text-muted-foreground">
            TXIRBIL Mecanizados S.L. trabaja por subcontratación en el
            mecanizado de precisión. Nuestra planta digital ayuda a 34 personas
            a conectar producción, calidad y mantenimiento.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sectores.map((sector, index) => (
            <div
              key={sector}
              className="rounded-xl border bg-card p-5 shadow-sm transition-transform hover:-translate-y-1"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/10 text-sm font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 font-semibold">{sector}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y bg-secondary/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Plataforma
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight">
              Información útil para cada equipo
            </h2>
            <div className="mt-8 grid gap-4">
              {[
                [Gauge, "Producción", "Seguimiento de partes, máquinas y órdenes"],
                [ShieldCheck, "Calidad", "Inspecciones y costes de no calidad"],
                [Sparkles, "Inteligencia artificial", "Ayuda para analizar la planta"],
              ].map(([Icon, title, description]) => {
                const FeatureIcon = Icon as typeof Gauge;
                return (
                  <div key={String(title)} className="flex gap-4 rounded-xl border bg-card p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <FeatureIcon size={20} />
                    </div>
                    <div>
                      <p className="font-semibold">{String(title)}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{String(description)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Parque principal</p>
                <h3 className="mt-1 text-xl font-bold">Máquinas CNC</h3>
              </div>
              <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-amber-700">
                8 equipos
              </span>
            </div>
            <div className="mt-5 overflow-hidden rounded-lg border">
              {maquinas.map(([codigo, nombre], index) => (
                <div
                  key={codigo}
                  className={`flex items-center justify-between px-4 py-3 ${
                    index !== maquinas.length - 1 ? "border-b" : ""
                  }`}
                >
                  <span className="font-mono text-xs font-bold text-primary">{codigo}</span>
                  <span className="text-right text-sm">{nombre}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
