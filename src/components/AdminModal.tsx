import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Camera,
  Database,
  Download,
  Edit3,
  MessageCircle,
  PlusCircle,
  RotateCcw,
  Trash2,
  Upload,
  Wrench,
} from 'lucide-react';
import type { Product, ProductCategory } from '@/types/store';
import { catalogApi } from '@/lib/api';
import { compressImageFile, formatBRL } from '@/lib/format';
import { ProductIcon } from '@/components/ProductIcon';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { FieldLabel, Input, Select, Textarea } from '@/components/ui/Input';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  storeWhatsapp: string;
  onCatalogUpdated: (products: Product[], whatsapp?: string) => void;
  onNotify: (msg: string, tone?: 'success' | 'info' | 'error') => void;
}

export function AdminModal({
  open,
  onClose,
  products,
  storeWhatsapp,
  onCatalogUpdated,
  onNotify,
}: AdminModalProps) {
  const [whatsappInput, setWhatsappInput] = useState(storeWhatsapp);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>(
    'Redes & Infraestrutura'
  );
  const [price, setPrice] = useState('');
  const [shortSpec, setShortSpec] = useState('');
  const [specs, setSpecs] = useState('');
  const [badge, setBadge] = useState('');
  const [image, setImage] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [busy, setBusy] = useState(false);

  const resetForm = () => {
    setEditId(null);
    setName('');
    setCategory('Redes & Infraestrutura');
    setPrice('');
    setShortSpec('');
    setSpecs('');
    setBadge('');
    setImage('');
    setImageUrlInput('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSaveWhatsapp = async () => {
    try {
      setBusy(true);
      const data = await catalogApi.updateWhatsapp(whatsappInput);
      onCatalogUpdated(products, data.whatsapp);
      setWhatsappInput(data.whatsapp);
      onNotify('WhatsApp da loja salvo no servidor Node.js!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao atualizar WhatsApp.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setImage(compressed);
      setImageUrlInput('');
      onNotify('Foto otimizada e carregada!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao processar imagem.',
        'error'
      );
    }
  };

  const handleSubmitProduct = async (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(price);
    if (!name.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      onNotify('Informe um nome e preço válido.', 'error');
      return;
    }

    const finalImage = image || imageUrlInput.trim();
    const payload = {
      name: name.trim(),
      category,
      price: numericPrice,
      shortSpec: shortSpec.trim(),
      specs: specs.trim(),
      image: finalImage,
      badge: badge.trim() || (editId ? '' : 'Novo'),
    };

    try {
      setBusy(true);
      if (editId !== null) {
        const updated = await catalogApi.updateProduct(editId, payload);
        onCatalogUpdated(
          products.map((p) => (p.id === editId ? updated : p))
        );
        onNotify('Produto atualizado no servidor!');
      } else {
        const created = await catalogApi.createProduct(payload);
        onCatalogUpdated([created, ...products]);
        onNotify('Novo produto salvo no catálogo!');
      }
      resetForm();
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao salvar produto.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleStartEdit = (prod: Product) => {
    setEditId(prod.id);
    setName(prod.name);
    setCategory(prod.category);
    setPrice(String(prod.price));
    setShortSpec(prod.shortSpec);
    setSpecs(prod.specs);
    setBadge(prod.badge ?? '');
    setImage(prod.image ?? '');
    setImageUrlInput(prod.image?.startsWith('http') ? prod.image : '');
  };

  const handleDelete = async (id: number) => {
    try {
      setBusy(true);
      await catalogApi.deleteProduct(id);
      onCatalogUpdated(products.filter((p) => p.id !== id));
      onNotify('Produto removido do catálogo.');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao remover produto.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleResetDefault = async () => {
    try {
      setBusy(true);
      const reset = await catalogApi.resetCatalog();
      onCatalogUpdated(reset.products, reset.whatsapp);
      onNotify('Catálogo padrão restaurado no servidor!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao restaurar catálogo.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  const handleImportJson = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed.products)) {
        throw new Error('Arquivo JSON inválido.');
      }
      setBusy(true);
      const updated = await catalogApi.importCatalog({
        products: parsed.products,
        whatsapp: parsed.whatsapp,
      });
      onCatalogUpdated(updated.products, updated.whatsapp);
      setWhatsappInput(updated.whatsapp);
      onNotify('Catálogo importado e salvo no servidor Node.js!');
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : 'Erro ao importar JSON.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="3xl"
      title={
        <span className="inline-flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-amber-500/15 text-amber-500 inline-flex items-center justify-center">
            <Wrench className="w-4 h-4" />
          </span>
          Modo Lojista — Catálogo & API Node.js
        </span>
      }
      subtitle="Alterações salvas diretamente em data/catalog.json via API REST Node.js"
    >
      <div className="p-5 space-y-6">
        {/* Persistence & Backup Banner */}
        <div className="bg-gradient-to-r from-emerald-950/60 to-[var(--bg-elevated)] border border-emerald-500/30 rounded-2xl p-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Database className="w-4 h-4" /> Persistência Node.js & Backup
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Todos os produtos, fotos e número de WhatsApp são persistidos no
                servidor Node.js. Exporte ou importe backups em JSON quando quiser.
              </p>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
              <a href="/api/catalog/export" download="catalogo-loja-do-ogro.json">
                <Button variant="primary" size="sm">
                  <Download className="w-3.5 h-3.5" />
                  <span>Backup JSON</span>
                </Button>
              </a>
              <label className="cursor-pointer inline-flex items-center gap-1.5 h-8 px-3 text-xs rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold transition-colors">
                <Upload className="w-3.5 h-3.5 text-sky-400" />
                <span>Importar JSON</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportJson}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Store WhatsApp Config */}
        <div className="ds-elevated rounded-2xl p-4">
          <FieldLabel className="text-emerald-500">
            <span className="inline-flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" /> Número de WhatsApp da Loja
              (DDD 71)
            </span>
          </FieldLabel>
          <div className="flex gap-2">
            <Input
              value={whatsappInput}
              onChange={(e) => setWhatsappInput(e.target.value)}
              placeholder="Ex: 5571999999999"
              className="font-mono"
            />
            <Button
              variant="primary"
              onClick={handleSaveWhatsapp}
              disabled={busy}
              className="shrink-0"
            >
              Salvar Número
            </Button>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] mt-1.5">
            Formato internacional sem espaços: 55 + 71 (Salvador/BA) + número.
          </p>
        </div>

        {/* Add / Edit Form */}
        <form
          onSubmit={handleSubmitProduct}
          className="ds-elevated rounded-2xl p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-500 inline-flex items-center gap-1.5">
              {editId !== null ? (
                <>
                  <Edit3 className="w-3.5 h-3.5" /> Editando Produto #{editId}
                </>
              ) : (
                <>
                  <PlusCircle className="w-3.5 h-3.5" /> Cadastrar Novo Produto
                </>
              )}
            </h4>
            {editId !== null && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] underline cursor-pointer"
              >
                Cancelar Edição
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nome do Produto (Ex: Switch 24 Portas Gigabit)"
            />
            <Select
              value={category}
              onChange={(e) => setCategory(e.target.value as ProductCategory)}
            >
              <option value="Redes & Infraestrutura">
                Redes & Infraestrutura
              </option>
              <option value="Hardware & Upgrades">Hardware & Upgrades</option>
              <option value="Periféricos & Acessórios">
                Periféricos & Acessórios
              </option>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              type="number"
              step="0.01"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Preço Normal (R$) Ex: 149.90"
              className="font-mono"
            />
            <Input
              required
              value={shortSpec}
              onChange={(e) => setShortSpec(e.target.value)}
              placeholder="Resumo curto (Ex: Cat6 100% Cobre)"
            />
            <Input
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="Selo (Ex: Mais Vendido)"
            />
          </div>

          {/* Image Upload or URL */}
          <div className="ds-surface rounded-xl p-3 space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-secondary)] inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-emerald-500" /> Foto Real do
              Produto (Opcional — Envie do PC ou cole o link)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
              <label className="cursor-pointer flex items-center justify-center gap-2 px-3 py-2 rounded-xl ds-elevated hover:border-emerald-500/40 text-xs text-[var(--text-secondary)] font-medium transition-colors">
                <Upload className="w-3.5 h-3.5 text-emerald-500" />
                <span>Escolher Arquivo de Foto</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <Input
                type="url"
                value={imageUrlInput}
                onChange={(e) => {
                  setImageUrlInput(e.target.value);
                  setImage(e.target.value.trim());
                }}
                placeholder="Ou cole a URL da imagem (https://...)"
                className="text-xs py-2"
              />
            </div>

            {image && (
              <div className="flex items-center justify-between ds-elevated rounded-xl p-2">
                <div className="flex items-center gap-3">
                  <img
                    src={image}
                    alt="Prévia"
                    className="w-12 h-12 rounded-lg object-cover border border-[var(--border-subtle)]"
                  />
                  <span className="text-xs text-emerald-500 font-medium">
                    Imagem carregada e pronta!
                  </span>
                </div>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => {
                    setImage('');
                    setImageUrlInput('');
                  }}
                >
                  Remover Foto
                </Button>
              </div>
            )}
          </div>

          <Textarea
            rows={2}
            required
            value={specs}
            onChange={(e) => setSpecs(e.target.value)}
            placeholder="Especificações técnicas completas..."
          />

          <div className="flex justify-end">
            <Button type="submit" variant="amber" disabled={busy}>
              {editId !== null ? 'Salvar Alterações' : 'Adicionar ao Catálogo'}
            </Button>
          </div>
        </form>

        {/* Product List */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Produtos Cadastrados ({products.length})
            </h4>
            <button
              type="button"
              onClick={handleResetDefault}
              disabled={busy}
              className="text-xs text-red-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Restaurar Padrão
            </button>
          </div>

          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {products.map((p) => {
              const hasImg = Boolean(p.image && p.image.trim() !== '');
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2 ds-elevated rounded-xl px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-lg ds-surface flex items-center justify-center text-emerald-500 shrink-0 overflow-hidden">
                      {hasImg ? (
                        <img
                          src={p.image}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ProductIcon icon={p.icon} className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-[var(--text-primary)] truncate">
                        {p.name}
                      </p>
                      <p className="text-[var(--text-muted)] font-mono">
                        {formatBRL(p.price)} • {p.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleStartEdit(p)}
                      className="text-amber-500"
                    >
                      Editar
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(p.id)}
                      aria-label={`Excluir ${p.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
