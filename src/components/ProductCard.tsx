import { Info, Maximize2, ShoppingCart } from 'lucide-react';
import type { Product } from '@/types/store';
import { formatBRL, getPixPrice } from '@/lib/format';
import { ProductIcon } from '@/components/ProductIcon';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onInspect,
}: ProductCardProps) {
  const pixPrice = getPixPrice(product.price);
  const installmentVal = product.price / 10;
  const hasRealImage = Boolean(product.image && product.image.trim() !== '');

  return (
    <article className="group ds-surface hover:border-emerald-500/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/20">
      <div>
        {/* Visual Header */}
        <div
          onClick={() => onInspect(product)}
          className={`cursor-pointer relative h-44 bg-gradient-to-br from-slate-800/40 via-[var(--bg-elevated)] to-[var(--bg-canvas)] border-b border-[var(--border-subtle)] flex items-center justify-center overflow-hidden ${
            hasRealImage ? 'p-0' : 'p-4'
          }`}
        >
          {!hasRealImage && (
            <div className="absolute inset-0 ds-dot-grid opacity-55 group-hover:opacity-85 transition-opacity" />
          )}

          {product.badge && (
            <Badge
              variant="emerald"
              className="absolute top-3 left-3 z-10 bg-slate-950/90 text-emerald-400 border-emerald-500/35 uppercase text-[10px]"
            >
              {product.badge}
            </Badge>
          )}

          <button
            type="button"
            title="Ver ficha técnica"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(product);
            }}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-lg bg-slate-950/80 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>

          {hasRealImage ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="relative z-10 w-16 h-16 rounded-2xl ds-surface group-hover:border-emerald-500/50 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform shadow-lg">
              <ProductIcon icon={product.icon} className="w-7 h-7" />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5">
          <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
            {product.category}
          </span>
          <h3
            onClick={() => onInspect(product)}
            className="cursor-pointer font-display font-bold text-[var(--text-primary)] text-base leading-snug mt-1 group-hover:text-emerald-500 transition-colors line-clamp-2"
          >
            {product.name}
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-2 line-clamp-2 leading-relaxed">
            {product.shortSpec}
          </p>
        </div>
      </div>

      {/* Pricing & Actions */}
      <div className="p-4 sm:p-5 pt-0 mt-auto">
        <div className="pt-3 border-t border-[var(--border-subtle)] mb-3.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl sm:text-2xl font-black font-mono text-emerald-500">
              {formatBRL(pixPrice)}
            </span>
            <span className="text-[11px] font-semibold text-emerald-500/90">
              no PIX
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            ou{' '}
            <span className="text-[var(--text-secondary)] font-medium">
              {formatBRL(product.price)}
            </span>{' '}
            em até 10x de {formatBRL(installmentVal)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => onAddToCart(product)}
            className="flex-1 h-9 text-xs sm:text-sm"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Adicionar</span>
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => onInspect(product)}
            title="Detalhes Técnicos"
            aria-label={`Ver ficha técnica de ${product.name}`}
          >
            <Info className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
