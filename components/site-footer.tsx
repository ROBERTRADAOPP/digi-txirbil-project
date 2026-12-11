import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center text-xs text-muted-foreground sm:flex-row sm:text-left lg:px-8">
        <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a className="hover:text-foreground" href="/legal/aviso-legal">Aviso legal</a>
          <a className="hover:text-foreground" href="/legal/privacidad">Privacidad</a>
          <a className="hover:text-foreground" href="/legal/cookies">Cookies</a>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
