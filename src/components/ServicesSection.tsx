import {
  Activity,
  Check,
  ClipboardCheck,
  Cpu,
  GitFork,
  MessageCircle,
  Network,
  Server,
  Wrench,
} from 'lucide-react';
import { SERVICES } from '@/data/services';
import type { ServiceItem } from '@/types/store';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Server> = {
  'racks-abnt': Server,
  'fibra-optica': Activity,
  'cabeamento-cat6': Network,
  'switches-gerenciaveis': GitFork,
  'manutencao-pcs': Cpu,
};

const ACCENT_ICON_STYLES: Record<ServiceItem['accent'], string> = {
  amber: 'bg-amber-500/12 border-amber-500/30 text-amber-500',
  emerald: 'bg-emerald-500/12 border-emerald-500/30 text-emerald-500',
  sky: 'bg-sky-500/12 border-sky-500/30 text-sky-500',
  purple: 'bg-purple-500/12 border-purple-500/30 text-purple-500',
};

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="mt-16 pt-12 border-t border-[var(--border-subtle)]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <Badge variant="amber" className="mb-2 px-3 py-1">
            <Wrench className="w-3.5 h-3.5" />
            <span>ENGENHARIA DE CAMPO & SUPORTE TÉCNICO</span>
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] flex items-center gap-2.5">
            <span className="w-2 h-7 rounded-full bg-amber-500 inline-block" />
            Serviços de Infraestrutura & Redes
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 max-w-2xl">
            Atendimento técnico especializado para empresas, condomínios,
            escritórios e residências em{' '}
            <strong className="text-[var(--text-primary)]">
              Salvador e Região Metropolitana
            </strong>
            . Escolha o serviço abaixo e solicite um orçamento sob medida.
          </p>
        </div>

        <Button
          variant="outline"
          onClick={() => onSelectService('Projeto Personalizado / Visita Técnica')}
          className="self-start md:self-auto border-amber-500/40 text-amber-500 hover:bg-amber-500/10"
        >
          <ClipboardCheck className="w-4 h-4" />
          <span>Agendar Visita Técnica</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.id] ?? Server;

          if (service.featured) {
            return (
              <div
                key={service.id}
                className="ds-surface hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all group md:col-span-2 lg:col-span-2"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${ACCENT_ICON_STYLES[service.accent]}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md ds-elevated text-amber-500">
                          {service.tag}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] mt-1">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)] font-mono pt-1">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-lg ds-elevated inline-flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => onSelectService(service.title)}
                      className="w-full lg:w-auto"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Solicitar Orçamento</span>
                    </Button>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={service.id}
              className="ds-surface hover:border-amber-500/50 rounded-2xl p-6 flex flex-col justify-between transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${ACCENT_ICON_STYLES[service.accent]}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md ds-elevated text-[var(--text-muted)]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-emerald-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)] font-mono">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant="outline"
                onClick={() => onSelectService(service.title)}
                className="mt-6 w-full bg-emerald-500/10 hover:bg-emerald-500 border-emerald-500/40 text-emerald-500 hover:text-slate-950 font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Solicitar Orçamento no WhatsApp</span>
              </Button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
