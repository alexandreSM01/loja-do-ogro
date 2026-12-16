import { useEffect, useState, type FormEvent } from 'react';
import { HardHat, MessageCircle } from 'lucide-react';
import { SERVICE_OPTIONS } from '@/data/services';
import { buildServiceQuoteText, buildWhatsAppUrl } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { FieldLabel, Input, Select, Textarea } from '@/components/ui/Input';

interface ServiceModalProps {
  open: boolean;
  initialService: string;
  storeWhatsapp: string;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function ServiceModal({
  open,
  initialService,
  storeWhatsapp,
  onClose,
  onNotify,
}: ServiceModalProps) {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState('');
  const [points, setPoints] = useState('');
  const [urgency, setUrgency] = useState('Normal (Agendar visita/orçamento)');
  const [details, setDetails] = useState('');

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = buildServiceQuoteText({
      service,
      clientName,
      location,
      points,
      urgency,
      details,
    });
    window.open(buildWhatsAppUrl(storeWhatsapp, msg), '_blank');
    onClose();
    onNotify('Redirecionando orçamento técnico para o WhatsApp!');
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      title={
        <span className="inline-flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 inline-flex items-center justify-center">
            <HardHat className="w-4 h-4" />
          </span>
          Orçamento de Serviço Técnico
        </span>
      }
      subtitle="Envie os detalhes direto para o WhatsApp do Ogro"
    >
      <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4">
        <div>
          <FieldLabel className="text-amber-500">Serviço Selecionado</FieldLabel>
          <Select value={service} onChange={(e) => setService(e.target.value)}>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel>Seu Nome / Empresa *</FieldLabel>
            <Input
              required
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Ex: Clínica Vida / João"
            />
          </div>
          <div>
            <FieldLabel>Bairro / Cidade *</FieldLabel>
            <Input
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ex: Pituba, Salvador - BA"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <FieldLabel>Qtd. de Pontos / Equipamentos</FieldLabel>
            <Input
              value={points}
              onChange={(e) => setPoints(e.target.value)}
              placeholder="Ex: 24 pontos, 1 rack 16U, 3 PCs"
            />
          </div>
          <div>
            <FieldLabel>Urgência / Prazo</FieldLabel>
            <Select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
              <option value="Normal (Agendar visita/orçamento)">
                Normal (Agendar visita)
              </option>
              <option value="Urgente (Para esta semana)">
                Urgente (Esta semana)
              </option>
              <option value="Emergência (Rede parada / Rompimento)">
                Emergência (Rede parada)
              </option>
            </Select>
          </div>
        </div>

        <div>
          <FieldLabel>Detalhes da Demanda</FieldLabel>
          <Textarea
            rows={3}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Descreva brevemente o que precisa (Ex: organizar rack com 2 switches e 1 patch panel, ou passar 12 pontos de rede Cat6)..."
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          <MessageCircle className="w-5 h-5" />
          <span>Enviar Solicitação no WhatsApp</span>
        </Button>
      </form>
    </Dialog>
  );
}
