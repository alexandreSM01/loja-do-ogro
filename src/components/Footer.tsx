import {
  Clock,
  CreditCard,
  FileSpreadsheet,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { STORE_CNPJ, STORE_NAME } from '@/lib/format';

interface FooterProps {
  onOpenDirectWhatsApp: () => void;
}

export function Footer({ onOpenDirectWhatsApp }: FooterProps) {
  return (
    <footer className="ds-surface border-t border-[var(--border-subtle)] mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-[var(--border-subtle)]">
          {/* Brand & CNPJ */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="font-display font-extrabold text-lg text-[var(--text-primary)]">
                LOJA DO <span className="text-emerald-500">OGRO</span>
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              <strong className="text-[var(--text-primary)]">{STORE_NAME}</strong>
              <br />
              Especialista em infraestrutura de redes, cabeamento estruturado,
              hardware e soluções em TI para empresas e usuários exigentes.
            </p>
            <div className="mt-4 inline-block px-3 py-1.5 rounded-lg ds-elevated font-mono text-xs text-[var(--text-secondary)]">
              CNPJ: {STORE_CNPJ}
            </div>
          </div>

          {/* Location & Service */}
          <div>
            <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-3">
              Atendimento & Logística
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <span>
                  Sediada em{' '}
                  <strong className="text-[var(--text-primary)]">
                    Salvador - Bahia
                  </strong>
                  <br />
                  Retirada rápida e entrega expressa na capital e RMS.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Seg a Sex: 08h às 18h | Sáb: 08h às 13h</span>
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Produtos novos, lacrados e com garantia</span>
              </li>
            </ul>
          </div>

          {/* Payment & WhatsApp */}
          <div>
            <h4 className="font-bold text-[var(--text-primary)] text-sm uppercase tracking-wider mb-3">
              Formas de Pagamento
            </h4>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-500/30 text-emerald-500 text-xs font-semibold inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> PIX (5% OFF)
              </span>
              <span className="px-3 py-1.5 rounded-lg ds-elevated text-[var(--text-secondary)] text-xs font-semibold inline-flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-amber-500" /> Cartão até 12x
              </span>
              <span className="px-3 py-1.5 rounded-lg ds-elevated text-[var(--text-secondary)] text-xs font-semibold inline-flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-sky-500" /> Faturamento PJ
              </span>
            </div>
            <Button
              variant="outline"
              onClick={onOpenDirectWhatsApp}
              className="w-full bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/40 text-emerald-500"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar com o Ogro no WhatsApp</span>
            </Button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © 2026 {STORE_NAME} • CNPJ {STORE_CNPJ}. Todos os direitos reservados.
          </p>
          <p className="font-mono">Salvador - BA • Brasil</p>
        </div>
      </div>
    </footer>
  );
}
