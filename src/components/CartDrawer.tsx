import { useState } from 'react';
import {
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
} from 'lucide-react';
import type { CartItem } from '@/types/store';
import { buildOrderText, buildWhatsAppUrl, formatBRL } from '@/lib/format';
import { ProductIcon } from '@/components/ProductIcon';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { FieldLabel, Input, Select } from '@/components/ui/Input';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  storeWhatsapp: string;
  onUpdateQty: (id: number, delta: number) => void;
  onRemoveItem: (id: number) => void;
  onNotify: (msg: string, tone?: 'success' | 'info' | 'error') => void;
}

export function CartDrawer({
  open,
  onClose,
  cart,
  storeWhatsapp,
  onUpdateQty,
  onRemoveItem,
  onNotify,
}: CartDrawerProps) {
  const [deliveryMethod, setDeliveryMethod] = useState(
    'Retirada em Salvador - BA (Grátis)'
  );
  const [cep, setCep] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PIX (5% de Desconto)');
  const [notes, setNotes] = useState('');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const isPix = paymentMethod.includes('PIX');
  const discount = isPix ? subtotal * 0.05 : 0;
  const finalTotal = subtotal - discount;

  const handleCheckoutWhatsApp = () => {
    if (cart.length === 0) return;
    if (!customerName.trim()) {
      onNotify(
        'Por favor, informe seu nome ou empresa antes de finalizar.',
        'error'
      );
      return;
    }

    const msg = buildOrderText({
      cart,
      customerName,
      deliveryMethod,
      cep,
      paymentMethod,
      notes,
    });
    window.open(buildWhatsAppUrl(storeWhatsapp, msg), '_blank');
  };

  const handleCopySummary = async () => {
    if (cart.length === 0) return;
    const msg = buildOrderText({
      cart,
      customerName,
      deliveryMethod,
      cep,
      paymentMethod,
      notes,
    });

    try {
      await navigator.clipboard.writeText(msg);
      onNotify('Resumo do pedido copiado para a área de transferência!');
    } catch {
      onNotify('Não foi possível copiar automaticamente.', 'error');
    }
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={
        <>
          <ShoppingCart className="w-5 h-5 text-emerald-500" />
          <h3 className="font-display font-bold text-[var(--text-primary)] text-lg">
            Seu Carrinho
          </h3>
          <Badge variant="emerald">
            {totalItems} {totalItems === 1 ? 'item' : 'itens'}
          </Badge>
        </>
      }
      footer={
        cart.length > 0 ? (
          <>
            <Button
              variant="primary"
              size="lg"
              onClick={handleCheckoutWhatsApp}
              className="w-full"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Finalizar Pedido no WhatsApp</span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={handleCopySummary}
              className="w-full text-xs"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>Copiar Resumo do Pedido</span>
            </Button>
          </>
        ) : undefined
      }
    >
      {cart.length === 0 ? (
        <div className="text-center py-14 px-4">
          <div className="w-16 h-16 rounded-2xl ds-elevated text-[var(--text-muted)] flex items-center justify-center mx-auto mb-3">
            <ShoppingCart className="w-7 h-7" />
          </div>
          <p className="font-display font-bold text-[var(--text-primary)]">
            Seu carrinho está vazio
          </p>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Adicione equipamentos de rede, hardware ou periféricos para montar seu
            pedido.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {cart.map((item) => {
              const hasRealImage = Boolean(item.image && item.image.trim() !== '');
              return (
                <div
                  key={item.id}
                  className="ds-elevated rounded-2xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl ds-surface flex items-center justify-center text-emerald-500 shrink-0 overflow-hidden">
                      {hasRealImage ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProductIcon icon={item.icon} className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs font-mono text-emerald-500 mt-0.5">
                        {formatBRL(item.price)}{' '}
                        <span className="text-[var(--text-muted)]">un.</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="w-7 h-7 rounded-lg"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus className="w-3 h-3" />
                    </Button>
                    <span className="w-6 text-center font-mono text-xs font-bold text-[var(--text-primary)]">
                      {item.qty}
                    </span>
                    <Button
                      variant="secondary"
                      size="icon"
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="w-7 h-7 rounded-lg"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="danger"
                      size="icon"
                      onClick={() => onRemoveItem(item.id)}
                      className="w-7 h-7 rounded-lg ml-1"
                      title="Remover"
                      aria-label={`Remover ${item.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Checkout Options */}
          <div className="space-y-4 pt-4 border-t border-[var(--border-subtle)]">
            <div>
              <FieldLabel>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-emerald-500" />
                  Modalidade de Entrega
                </span>
              </FieldLabel>
              <Select
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              >
                <option value="Retirada em Salvador - BA (Grátis)">
                  Retirada em Salvador - BA (Grátis)
                </option>
                <option value="Entrega Expressa Salvador / RMS (A combinar)">
                  Entrega Expressa Salvador / RMS (Motoboy)
                </option>
                <option value="Envio via Transportadora / Correios">
                  Envio via Transportadora / Correios (Brasil)
                </option>
              </Select>
            </div>

            {!deliveryMethod.includes('Retirada') && (
              <div>
                <FieldLabel>CEP de Entrega</FieldLabel>
                <Input
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="Ex: 40000-000"
                  maxLength={9}
                  className="font-mono"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <FieldLabel>Seu Nome / Empresa *</FieldLabel>
                <Input
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ex: Carlos Silva"
                />
              </div>
              <div>
                <FieldLabel>Forma de Pagamento</FieldLabel>
                <Select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="PIX (5% de Desconto)">
                    PIX (5% de Desconto)
                  </option>
                  <option value="Cartão de Crédito">Cartão de Crédito</option>
                  <option value="Dinheiro na Entrega / Retirada">
                    Dinheiro na Entrega
                  </option>
                </Select>
              </div>
            </div>

            <div>
              <FieldLabel>Observações (Opcional)</FieldLabel>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Preciso de nota fiscal para CNPJ, horário..."
              />
            </div>

            <div className="ds-elevated rounded-2xl p-4 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--text-muted)]">
                <span>Subtotal (Tabela):</span>
                <span className="font-mono">{formatBRL(subtotal)}</span>
              </div>
              {isPix && (
                <div className="flex justify-between text-emerald-500 font-medium">
                  <span>Desconto PIX (5%):</span>
                  <span className="font-mono">- {formatBRL(discount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-[var(--border-subtle)] flex justify-between items-baseline">
                <span className="font-bold text-[var(--text-primary)]">
                  Total Final:
                </span>
                <span className="font-mono text-xl font-black text-emerald-500">
                  {formatBRL(finalTotal)}
                </span>
              </div>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
}
