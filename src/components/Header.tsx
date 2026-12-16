import {
  Moon,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { STORE_CNPJ } from '@/lib/format';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onResetFilters: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAdmin: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onResetFilters,
  cartCount,
  onOpenCart,
  onOpenAdmin,
  theme,
  onToggleTheme,
}: HeaderProps) {
  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-emerald-950/90 via-slate-900 to-amber-950/70 border-b border-emerald-500/20 text-xs sm:text-sm py-2 px-4 text-slate-200">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>
              <strong className="text-emerald-400">Salvador & RMS:</strong>{' '}
              Entrega Expressa no mesmo dia ou Retirada Rápida!
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 font-mono text-xs text-slate-300">
            <span className="text-emerald-400 font-semibold">5% OFF no PIX</span>
            <span className="opacity-40">•</span>
            <span>CNPJ: {STORE_CNPJ}</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Glass Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-canvas)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between gap-4">
            {/* Brand */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onResetFilters();
              }}
              className="flex items-center gap-3 group shrink-0"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 p-[2px] shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-base sm:text-xl tracking-tight text-[var(--text-primary)] leading-none">
                    LOJA DO <span className="text-emerald-500">OGRO</span>
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/12 text-amber-500 border border-amber-500/30">
                    PRO
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-mono text-[var(--text-muted)] tracking-wide mt-0.5">
                  DA TECNOLOGIA • SALVADOR-BA
                </p>
              </div>
            </a>

            {/* Desktop Search */}
            <div className="hidden md:block flex-1 max-w-xl">
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
                placeholder="Buscar switch, cabo cat6, SSD NVMe, roteador, nobreak..."
                aria-label="Buscar produtos"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <Button
                variant="outline"
                size="icon"
                onClick={onToggleTheme}
                title={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                aria-label="Alternar tema"
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-slate-700" />
                )}
              </Button>

              <Button
                variant="outline"
                size="md"
                onClick={onOpenAdmin}
                title="Gerenciar Catálogo (Modo Lojista)"
                className="px-3"
              >
                <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                <span className="hidden lg:inline">Modo Lojista</span>
              </Button>

              <Button variant="primary" size="md" onClick={onOpenCart}>
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-slate-950 text-emerald-400 font-mono text-xs font-bold">
                  {cartCount}
                </span>
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="mt-3 md:hidden">
            <Input
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
              placeholder="O que você procura hoje? (Ex: Cat6, SSD...)"
              aria-label="Buscar produtos no celular"
            />
          </div>
        </div>
      </header>
    </>
  );
}
