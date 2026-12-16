import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Cpu,
  Keyboard,
  Network,
  Search,
} from 'lucide-react';
import type {
  CartItem,
  CategoryFilter,
  Product,
  SortOption,
} from '@/types/store';
import { catalogApi } from '@/lib/api';
import { buildWhatsAppUrl } from '@/lib/format';
import { AdminModal } from '@/components/AdminModal';
import { CartDrawer } from '@/components/CartDrawer';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { ProductModal } from '@/components/ProductModal';
import { ServiceModal } from '@/components/ServiceModal';
import { ServicesSection } from '@/components/ServicesSection';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Input';
import { Toast, type ToastState } from '@/components/ui/Toast';

const CATEGORY_TABS: {
  id: CategoryFilter;
  label: string;
  icon?: typeof Network;
  iconClass?: string;
}[] = [
  { id: 'Todos', label: 'Todos os Produtos' },
  {
    id: 'Redes & Infraestrutura',
    label: 'Redes & Infra',
    icon: Network,
    iconClass: 'text-emerald-500',
  },
  {
    id: 'Hardware & Upgrades',
    label: 'Hardware & Upgrades',
    icon: Cpu,
    iconClass: 'text-amber-500',
  },
  {
    id: 'Periféricos & Acessórios',
    label: 'Periféricos & Energia',
    icon: Keyboard,
    iconClass: 'text-sky-500',
  },
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('ogro_cart_v1');
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function loadInitialTheme(): 'dark' | 'light' {
  try {
    return localStorage.getItem('ogro_theme_v1') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [storeWhatsapp, setStoreWhatsapp] = useState('5571999999999');
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [theme, setTheme] = useState<'dark' | 'light'>(loadInitialTheme);

  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(
    null
  );
  const [serviceModal, setServiceModal] = useState<{
    open: boolean;
    service: string;
  }>({ open: false, service: 'Organização de Racks Padrão ABNT' });

  const [toast, setToast] = useState<ToastState>({
    message: '',
    tone: 'success',
    visible: false,
  });
  const toastTimer = useRef<number | undefined>(undefined);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' | 'error' = 'success') => {
      setToast({ message, tone, visible: true });
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, 2800);
    },
    []
  );

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('ogro_theme_v1', theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Persist cart locally
  useEffect(() => {
    try {
      localStorage.setItem('ogro_cart_v1', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Load catalog from Node.js API
  const fetchCatalog = useCallback(async () => {
    try {
      setLoading(true);
      setApiError(null);
      const data = await catalogApi.getCatalog();
      setProducts(data.products);
      setStoreWhatsapp(data.whatsapp);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : 'Não foi possível conectar ao servidor Node.js.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCatalog();
  }, [fetchCatalog]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat =
        selectedCategory === 'Todos' || p.category === selectedCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`"${product.name}" adicionado ao carrinho!`);
  };

  const handleUpdateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetFilters = () => {
    setSelectedCategory('Todos');
    setSearchQuery('');
    setSortBy('featured');
  };

  const handleOpenDirectWhatsApp = () => {
    window.open(
      buildWhatsAppUrl(
        storeWhatsapp,
        'Olá, Ogro da Tecnologia! Vim pelo site e gostaria de fazer uma cotação de equipamentos.'
      ),
      '_blank'
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetFilters={handleResetFilters}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAdmin={() => setAdminOpen(true)}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
      />

      <Hero
        onOpenDirectWhatsApp={handleOpenDirectWhatsApp}
        totalProducts={products.length}
      />

      {/* Main Catalog */}
      <main
        id="catalogo"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
      >
        {/* Filter & Sort Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <span className="w-2 h-6 rounded-full bg-emerald-500 inline-block" />
              Catálogo Técnico
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1">
              {loading
                ? 'Carregando produtos da API Node.js...'
                : `Exibindo ${filteredProducts.length} ${
                    filteredProducts.length === 1
                      ? 'item disponível'
                      : 'itens disponíveis'
                  }`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
              {CATEGORY_TABS.map((tab) => {
                const active = selectedCategory === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                        : 'ds-surface text-[var(--text-secondary)] hover:border-emerald-500/40'
                    }`}
                  >
                    {Icon && (
                      <Icon
                        className={`w-3.5 h-3.5 ${
                          active ? 'text-slate-950' : tab.iconClass
                        }`}
                      />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Sort Select */}
            <div className="flex items-center gap-2 shrink-0">
              <ArrowUpDown className="w-4 h-4 text-[var(--text-muted)] hidden sm:block" />
              <Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Ordenar produtos"
                className="py-2 text-xs sm:text-sm sm:w-44"
              >
                <option value="featured">Destaques</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="name-asc">Nome (A–Z)</option>
              </Select>
            </div>
          </div>
        </div>

        {/* Loading Skeleton / Error / Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="ds-surface rounded-2xl h-80 animate-pulse p-4 flex flex-col justify-between"
              >
                <div className="h-36 rounded-xl bg-slate-500/10" />
                <div className="space-y-2">
                  <div className="h-3 w-24 rounded bg-slate-500/15" />
                  <div className="h-4 w-3/4 rounded bg-slate-500/15" />
                  <div className="h-3 w-full rounded bg-slate-500/10" />
                </div>
                <div className="h-9 rounded-xl bg-slate-500/15" />
              </div>
            ))}
          </div>
        ) : apiError ? (
          <div className="text-center py-14 px-4 ds-surface rounded-3xl">
            <p className="font-display font-bold text-lg text-red-400">
              Erro ao carregar catálogo
            </p>
            <p className="text-sm text-[var(--text-muted)] mt-1">{apiError}</p>
            <Button variant="primary" className="mt-5" onClick={fetchCatalog}>
              Tentar Novamente
            </Button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-4 ds-surface rounded-3xl">
            <div className="w-16 h-16 rounded-2xl ds-elevated text-[var(--text-muted)] flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Nenhum produto encontrado
            </h3>
            <p className="text-sm text-[var(--text-muted)] mt-1 max-w-md mx-auto">
              Não encontramos itens com esse termo ou filtro. Tente buscar por
              palavras-chave como "Cat6", "Switch", "SSD" ou limpe os filtros.
            </p>
            <Button
              variant="primary"
              className="mt-5"
              onClick={handleResetFilters}
            >
              Mostrar Todos os Produtos
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onInspect={setInspectedProduct}
              />
            ))}
          </div>
        )}

        <ServicesSection
          onSelectService={(title) =>
            setServiceModal({ open: true, service: title })
          }
        />
      </main>

      <Footer onOpenDirectWhatsApp={handleOpenDirectWhatsApp} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        storeWhatsapp={storeWhatsapp}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onNotify={showToast}
      />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ServiceModal
        open={serviceModal.open}
        initialService={serviceModal.service}
        storeWhatsapp={storeWhatsapp}
        onClose={() => setServiceModal((prev) => ({ ...prev, open: false }))}
        onNotify={(msg) => showToast(msg)}
      />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        products={products}
        storeWhatsapp={storeWhatsapp}
        onCatalogUpdated={(nextProducts, nextWa) => {
          setProducts(nextProducts);
          if (nextWa) setStoreWhatsapp(nextWa);
        }}
        onNotify={showToast}
      />

      <Toast {...toast} />
    </div>
  );
}

export default App;
