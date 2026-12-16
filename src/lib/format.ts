import type { CartItem } from '@/types/store';

export const STORE_CNPJ = '30.324.288/0001-10';
export const STORE_NAME = 'Loja do Ogro da Tecnologia';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function getPixPrice(price: number): number {
  return price * 0.95;
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export interface OrderSummaryInput {
  cart: CartItem[];
  customerName: string;
  deliveryMethod: string;
  cep: string;
  paymentMethod: string;
  notes: string;
}

export function buildOrderText({
  cart,
  customerName,
  deliveryMethod,
  cep,
  paymentMethod,
  notes,
}: OrderSummaryInput): string {
  const name = customerName.trim() || 'Cliente';
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const isPix = paymentMethod.includes('PIX');
  const discount = isPix ? subtotal * 0.05 : 0;
  const finalTotal = subtotal - discount;

  const lines = [
    `🛡️ *NOVO PEDIDO — ${STORE_NAME.toUpperCase()}*`,
    `CNPJ: ${STORE_CNPJ} | Salvador - BA`,
    '--------------------------------------',
    `👤 *Cliente:* ${name}`,
    `🚚 *Entrega:* ${deliveryMethod}`,
  ];

  if (!deliveryMethod.includes('Retirada') && cep.trim()) {
    lines.push(`📍 *CEP:* ${cep.trim()}`);
  }

  lines.push(`💳 *Pagamento:* ${paymentMethod}`);
  if (notes.trim()) {
    lines.push(`📝 *Obs:* ${notes.trim()}`);
  }

  lines.push('--------------------------------------', '🛒 *ITENS DO PEDIDO:*', '');

  cart.forEach((item, idx) => {
    lines.push(`${idx + 1}. *${item.qty}x* ${item.name}`);
    lines.push(`   Valor: ${formatBRL(item.price * item.qty)}`);
  });

  lines.push('--------------------------------------', `Subtotal: ${formatBRL(subtotal)}`);
  if (isPix) {
    lines.push(`Desconto PIX (5%): -${formatBRL(discount)}`);
  }
  lines.push(
    `💰 *TOTAL FINAL: ${formatBRL(finalTotal)}*`,
    '--------------------------------------',
    'Aguardo confirmação de disponibilidade e dados para pagamento!'
  );

  return lines.join('\n');
}

export interface ServiceQuoteInput {
  service: string;
  clientName: string;
  location: string;
  points: string;
  urgency: string;
  details: string;
}

export function buildServiceQuoteText(input: ServiceQuoteInput): string {
  return [
    `🛠️ *ORÇAMENTO DE SERVIÇO — ${STORE_NAME.toUpperCase()}*`,
    `CNPJ: ${STORE_CNPJ} | Salvador - BA`,
    '--------------------------------------',
    `🔧 *Serviço:* ${input.service}`,
    `👤 *Cliente / Empresa:* ${input.clientName.trim()}`,
    `📍 *Local / Bairro:* ${input.location.trim()}`,
    `📊 *Qtd. Pontos / Equip.:* ${input.points.trim() || 'Não especificado'}`,
    `⏱️ *Urgência:* ${input.urgency}`,
    `📝 *Detalhes:* ${input.details.trim() || 'Sem observações adicionais.'}`,
    '--------------------------------------',
    'Olá! Gostaria de receber um orçamento ou agendar uma avaliação técnica.',
  ].join('\n');
}

/**
 * Compresses and resizes an uploaded image file client-side to keep payloads lightweight.
 */
export function compressImageFile(file: File, maxDim = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler arquivo de imagem.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo não é uma imagem válida.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Contexto 2D indisponível.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(event.target?.result ?? '');
    };
    reader.readAsDataURL(file);
  });
}
