import { ShoppingCart } from 'lucide-react';
import type { Product } from '@/types/store';
import { formatBRL, getPixPrice } from '@/lib/format';
import { ProductIcon } from '@/components/ProductIcon';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const hasRealImage = Boolean(product?.image && product.image.trim() !== '');

  return (
    <Dialog
      open={Boolean(product)}
      onClose={onClose}
      maxWidth="lg"
      headerBadge={
        product ? (
          <Badge variant="emerald" className="uppercase">
            {product.category}
          </Badge>
        ) : undefined
      }
      title={product?.name}
    >
      {product && (
        <div className="p-5 sm:p-6 space-y-4">
          <div className="h-52 rounded-2xl ds-elevated flex items-center justify-center text-emerald-500 overflow-hidden relative">
            {!hasRealImage && (
              <div className="absolute inset-0 ds-dot-grid opacity-50" />
            )}
            {hasRealImage ? (
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <ProductIcon icon={product.icon} className="w-16 h-16 relative z-10" />
            )}
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Especificações Técnicas
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed ds-elevated p-3.5 rounded-xl font-mono">
              {product.specs}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 gap-4">
            <div>
              <p className="text-xs text-[var(--text-muted)]">
                À vista no PIX (5% OFF)
              </p>
              <p className="text-2xl font-black font-mono text-emerald-500">
                {formatBRL(getPixPrice(product.price))}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                ou {formatBRL(product.price)} em até 10x sem juros
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Adicionar</span>
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
