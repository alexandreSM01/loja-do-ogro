import {
  ArrowDown,
  FileText,
  HardHat,
  Headset,
  MessageCircle,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface HeroProps {
  onOpenDirectWhatsApp: () => void;
  totalProducts: number;
}

export function Hero({ onOpenDirectWhatsApp, totalProducts }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="ds-surface rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 ds-dot-grid opacity-30 pointer-events-none" />
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Primary Copy */}
            <div className="lg:col-span-8">
              <Badge variant="emerald" className="mb-4 px-3 py-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>INFRAESTRUTURA • HARDWARE • REDES</span>
              </Badge>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight leading-[1.12]">
                Sem enrolação:{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                  hardware e rede
                </span>{' '}
                de verdade.
              </h1>

              <p className="mt-4 text-[var(--text-secondary)] text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
                Equipamentos selecionados por quem entende de campo. De cabos Cat6
                blindados e switches gerenciáveis a upgrades NVMe de alta performance —
                com{' '}
                <strong className="text-[var(--text-primary)]">
                  atendimento direto em Salvador - BA
                </strong>{' '}
                e envio para todo o Brasil.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#catalogo">
                  <Button variant="primary" size="lg">
                    <span>Ver Ofertas Disponíveis</span>
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                </a>
                <a href="#servicos">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 dark:text-amber-300"
                  >
                    <HardHat className="w-4 h-4 text-amber-400" />
                    <span>Serviços de Infra & Redes</span>
                  </Button>
                </a>
                <Button variant="secondary" size="lg" onClick={onOpenDirectWhatsApp}>
                  <MessageCircle className="w-4 h-4 text-emerald-500" />
                  <span>Cotação Rápida</span>
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[var(--text-muted)]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/12 flex items-center justify-center text-emerald-500 shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>
                  <span>Entrega ágil em Salvador/BA</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/12 flex items-center justify-center text-amber-500 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <span>Venda CPF e CNPJ com NF</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/12 flex items-center justify-center text-emerald-500 shrink-0">
                    <Headset className="w-4 h-4" />
                  </div>
                  <span>Suporte técnico especializado</span>
                </div>
              </div>
            </div>

            {/* Bento Highlights Card */}
            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-3">
              <div className="ds-elevated rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Desconto à Vista
                  </p>
                  <p className="font-display text-2xl font-extrabold text-emerald-500 mt-0.5">
                    5% OFF no PIX
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center">
                  <Zap className="w-5 h-5" />
                </div>
              </div>

              <div className="ds-elevated rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    Catálogo Ativo
                  </p>
                  <p className="font-display text-2xl font-extrabold text-[var(--text-primary)] mt-0.5">
                    {totalProducts} Itens Pro
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
              </div>

              <div className="col-span-2 lg:col-span-1 ds-elevated rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <span>PARCELAMENTO</span>
                  <span className="text-emerald-500 font-bold">ATÉ 10x / 12x</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                  Faturamento para empresas (CNPJ), garantia oficial e atendimento
                  técnico direto pelo WhatsApp DDD 71.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
