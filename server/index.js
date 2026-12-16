import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { DEFAULT_PRODUCTS, DEFAULT_WHATSAPP } from './defaultCatalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DATA_FILE = path.join(DATA_DIR, 'catalog.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const PORT = Number(process.env.PORT) || 3000;

const CATEGORY_ICON_MAP = {
  'Redes & Infraestrutura': 'fa-network-wired',
  'Hardware & Upgrades': 'fa-microchip',
  'Periféricos & Acessórios': 'fa-keyboard',
};

function createDefaultCatalog() {
  return {
    store: 'Loja do Ogro da Tecnologia',
    cnpj: '30.324.288/0001-10',
    whatsapp: DEFAULT_WHATSAPP,
    products: DEFAULT_PRODUCTS,
  };
}

async function readCatalog() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.products)) {
      throw new Error('Invalid catalog format');
    }
    return {
      store: parsed.store || 'Loja do Ogro da Tecnologia',
      cnpj: parsed.cnpj || '30.324.288/0001-10',
      whatsapp: parsed.whatsapp || DEFAULT_WHATSAPP,
      products: parsed.products,
    };
  } catch {
    const fallback = createDefaultCatalog();
    await writeCatalog(fallback);
    return fallback;
  }
}

async function writeCatalog(catalog) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(catalog, null, 2), 'utf-8');
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'loja-do-ogro-api', timestamp: new Date().toISOString() });
});

app.get('/api/catalog', async (_req, res, next) => {
  try {
    const catalog = await readCatalog();
    res.json(catalog);
  } catch (err) {
    next(err);
  }
});

app.get('/api/catalog/export', async (_req, res, next) => {
  try {
    const catalog = await readCatalog();
    res.setHeader('Content-Disposition', 'attachment; filename="catalogo-loja-do-ogro.json"');
    res.json({
      ...catalog,
      exportedAt: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/catalog/import', async (req, res, next) => {
  try {
    const { products, whatsapp } = req.body ?? {};
    if (!Array.isArray(products)) {
      res.status(400).json({ error: 'Lista de produtos inválida no JSON.' });
      return;
    }

    const current = await readCatalog();
    const nextWhatsapp =
      typeof whatsapp === 'string' && whatsapp.replace(/\D/g, '').length >= 10
        ? whatsapp.replace(/\D/g, '')
        : current.whatsapp;

    const updated = {
      ...current,
      whatsapp: nextWhatsapp,
      products,
    };

    await writeCatalog(updated);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

app.put('/api/settings/whatsapp', async (req, res, next) => {
  try {
    const digits = String(req.body?.whatsapp ?? '').replace(/\D/g, '');
    if (digits.length < 10) {
      res.status(400).json({ error: 'Digite um número válido com DDD (Ex: 5571999999999).' });
      return;
    }
    const catalog = await readCatalog();
    catalog.whatsapp = digits;
    await writeCatalog(catalog);
    res.json({ whatsapp: catalog.whatsapp });
  } catch (err) {
    next(err);
  }
});

app.post('/api/products', async (req, res, next) => {
  try {
    const { name, category, price, shortSpec, specs, image, badge } = req.body ?? {};
    const parsedPrice = Number(price);

    if (!name || typeof name !== 'string' || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      res.status(400).json({ error: 'Nome e preço válido são obrigatórios.' });
      return;
    }

    const catalog = await readCatalog();
    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      category: category || 'Redes & Infraestrutura',
      shortSpec: String(shortSpec ?? '').trim(),
      specs: String(specs ?? '').trim(),
      price: parsedPrice,
      image: String(image ?? '').trim(),
      icon: CATEGORY_ICON_MAP[category] || 'fa-box',
      badge: String(badge ?? '').trim() || 'Novo',
    };

    catalog.products.unshift(newProduct);
    await writeCatalog(catalog);
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

app.put('/api/products/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, category, price, shortSpec, specs, image, badge } = req.body ?? {};
    const parsedPrice = Number(price);

    if (!name || typeof name !== 'string' || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      res.status(400).json({ error: 'Nome e preço válido são obrigatórios.' });
      return;
    }

    const catalog = await readCatalog();
    const index = catalog.products.findIndex((p) => String(p.id) === String(id));
    if (index === -1) {
      res.status(404).json({ error: 'Produto não encontrado.' });
      return;
    }

    const existing = catalog.products[index];
    const nextCategory = category || existing.category;
    const updatedProduct = {
      ...existing,
      name: name.trim(),
      category: nextCategory,
      price: parsedPrice,
      shortSpec: String(shortSpec ?? existing.shortSpec).trim(),
      specs: String(specs ?? existing.specs).trim(),
      image: image !== undefined ? String(image).trim() : existing.image,
      badge: badge !== undefined ? String(badge).trim() : existing.badge,
      icon: CATEGORY_ICON_MAP[nextCategory] || existing.icon,
    };

    catalog.products[index] = updatedProduct;
    await writeCatalog(catalog);
    res.json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

app.delete('/api/products/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const catalog = await readCatalog();
    const filtered = catalog.products.filter((p) => String(p.id) !== String(id));
    if (filtered.length === catalog.products.length) {
      res.status(404).json({ error: 'Produto não encontrado.' });
      return;
    }
    catalog.products = filtered;
    await writeCatalog(catalog);
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

app.post('/api/products/reset', async (_req, res, next) => {
  try {
    const current = await readCatalog();
    const resetCatalog = {
      ...current,
      products: DEFAULT_PRODUCTS,
    };
    await writeCatalog(resetCatalog);
    res.json(resetCatalog);
  } catch (err) {
    next(err);
  }
});

// Serve built Vite frontend in production or when dist/ exists
if (existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(500).json({ error: 'Erro interno no servidor.' });
});

app.listen(PORT, () => {
  console.log(`Loja do Ogro API running on http://localhost:${PORT}`);
});
