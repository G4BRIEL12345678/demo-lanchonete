import { useEffect, useState, type FormEvent } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  FolderPlus,
  Lock,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2,
} from 'lucide-react';
import { auth, isFirebaseConfigured } from '../firebase/config';
import { FALLBACK_IMAGE } from '../data/demoData';
import type { CategoryItem, Product, StoreSettings } from '../types';

interface AdminPageProps {
  products: Product[];
  categories: CategoryItem[];
  settings: StoreSettings;
  onSaveProduct: (product: Product) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
  onToggleActive: (id: string, active: boolean) => Promise<void>;
  onAddCategory: (name: string) => Promise<void>;
  onDeleteCategory: (id: string) => Promise<void>;
  onSaveSettings: (settings: StoreSettings) => Promise<void>;
  onBackToSite: () => void;
}

const EMPTY_FORM: Omit<Product, 'id'> = {
  name: 'SEU NOME AQUI',
  displayPrice: 'SEU PREÇO AQUI',
  price: 29.9,
  description: 'Descrição do produto aqui',
  category: 'Hambúrgueres',
  imageUrl: FALLBACK_IMAGE,
  featured: false,
  active: true,
};

export function AdminPage({
  products,
  categories,
  settings,
  onSaveProduct,
  onDeleteProduct,
  onToggleActive,
  onAddCategory,
  onDeleteCategory,
  onSaveSettings,
  onBackToSite,
}: AdminPageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [demoUnlocked, setDemoUnlocked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'products' | 'categories' | 'settings'>(
    'products'
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, 'id'>>(EMPTY_FORM);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [storeForm, setStoreForm] = useState<StoreSettings>(settings);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    setStoreForm(settings);
  }, [settings]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  const isAuthenticated = isFirebaseConfigured ? Boolean(user) : demoUnlocked;

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3000);
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!isFirebaseConfigured || !auth) {
      setDemoUnlocked(true);
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setAuthError('E-mail ou senha inválidos no Firebase Authentication.');
    }
  };

  const handleLogout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    } else {
      setDemoUnlocked(false);
    }
  };

  const handleSubmitProduct = async (e: FormEvent) => {
    e.preventDefault();
    const product: Product = {
      id: editingId || `prod-${Date.now()}`,
      ...form,
      price: Number(form.price) || 0,
    };
    await onSaveProduct(product);
    setEditingId(null);
    setForm(EMPTY_FORM);
    notify(editingId ? 'Produto atualizado com sucesso!' : 'Produto adicionado!');
  };

  const handleEditProduct = (product: Product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      displayPrice: product.displayPrice,
      price: product.price,
      description: product.description,
      category: product.category,
      imageUrl: product.imageUrl,
      featured: product.featured,
      active: product.active,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCat = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    await onAddCategory(newCategoryName);
    setNewCategoryName('');
    notify('Categoria adicionada!');
  };

  const handleSaveStore = async (e: FormEvent) => {
    e.preventDefault();
    await onSaveSettings(storeForm);
    notify('Configurações da loja salvas!');
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-black px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-brand-surface p-8 shadow-2xl">
          <button
            type="button"
            onClick={onBackToSite}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-brand-yellow"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para o site
          </button>

          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-red/20 text-brand-yellow">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold uppercase text-white">
                Painel Administrativo
              </h1>
              <p className="text-xs text-zinc-400">
                {isFirebaseConfigured
                  ? 'Protegido com Firebase Authentication'
                  : 'Modo Demonstração (Firebase não configurado no .env)'}
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {isFirebaseConfigured && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-300">
                    E-mail do Administrador
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@sualanchonete.com"
                    className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-3 text-sm text-white outline-none focus:border-brand-yellow"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-300">
                    Senha
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-3 text-sm text-white outline-none focus:border-brand-yellow"
                  />
                </div>
              </>
            )}

            {authError && (
              <p className="rounded-lg bg-red-950/70 px-3 py-2 text-xs text-red-300">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-brand-red py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-500"
            >
              {isFirebaseConfigured
                ? 'Entrar no Painel'
                : 'Entrar no Painel (Modo Demonstração)'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black pb-16 text-white">
      {/* Topo Admin */}
      <header className="border-b border-zinc-800 bg-brand-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-3 py-2 text-xs font-semibold text-zinc-300 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <ArrowLeft className="h-4 w-4" />
              Ver Loja
            </button>
            <div>
              <h1 className="font-display text-xl font-bold uppercase text-brand-yellow">
                Painel Administrativo
              </h1>
              <p className="text-xs text-zinc-400">
                {isFirebaseConfigured
                  ? 'Conectado ao Firebase Firestore'
                  : 'Salvando localmente (Modo Demonstração)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:bg-brand-red hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 pt-6">
        {feedback && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-green-700/50 bg-green-950/60 px-4 py-3 text-sm font-semibold text-green-300">
            <CheckCircle2 className="h-4 w-4" />
            {feedback}
          </div>
        )}

        {/* Abas */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              activeTab === 'products'
                ? 'bg-brand-red text-white'
                : 'border border-zinc-800 bg-brand-surface text-zinc-300'
            }`}
          >
            <Plus className="h-4 w-4" />
            Produtos ({products.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('categories')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              activeTab === 'categories'
                ? 'bg-brand-red text-white'
                : 'border border-zinc-800 bg-brand-surface text-zinc-300'
            }`}
          >
            <FolderPlus className="h-4 w-4" />
            Categorias ({categories.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${
              activeTab === 'settings'
                ? 'bg-brand-red text-white'
                : 'border border-zinc-800 bg-brand-surface text-zinc-300'
            }`}
          >
            <Settings className="h-4 w-4" />
            Configurações da Loja
          </button>
        </div>

        {/* ABA: PRODUTOS */}
        {activeTab === 'products' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSubmitProduct}
              className="space-y-4 rounded-2xl border border-zinc-800 bg-brand-surface p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-bold uppercase text-brand-yellow">
                {editingId ? 'Editar Produto' : 'Novo Produto'}
              </h2>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-300">
                  Nome do Produto
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-300">
                    Texto do Preço Exibido
                  </label>
                  <input
                    type="text"
                    required
                    value={form.displayPrice}
                    onChange={(e) =>
                      setForm({ ...form, displayPrice: e.target.value })
                    }
                    placeholder="Ex: R$ 29,90 ou SEU PREÇO AQUI"
                    className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-300">
                    Valor Numérico (Carrinho)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: Number(e.target.value) })
                    }
                    className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-300">
                  Categoria
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-300">
                  URL da Foto
                </label>
                <input
                  type="url"
                  required
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-zinc-300">
                  Descrição
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-zinc-700 bg-brand-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
                />
              </div>

              <div className="flex items-center gap-6 pt-1 text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) =>
                      setForm({ ...form, featured: e.target.checked })
                    }
                    className="h-4 w-4 accent-brand-yellow"
                  />
                  Mais Vendido
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) =>
                      setForm({ ...form, active: e.target.checked })
                    }
                    className="h-4 w-4 accent-brand-red"
                  />
                  Ativo no Cardápio
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-red py-3 text-sm font-bold text-white hover:bg-red-500"
                >
                  <Save className="h-4 w-4" />
                  {editingId ? 'Salvar Alterações' : 'Cadastrar Produto'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm(EMPTY_FORM);
                    }}
                    className="rounded-xl border border-zinc-700 px-4 py-3 text-sm font-semibold text-zinc-300 hover:bg-zinc-800"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>

            {/* Lista de Produtos */}
            <div className="space-y-3 lg:col-span-7">
              {products.map((product) => (
                <div
                  key={product.id}
                  className={`flex items-center gap-4 rounded-2xl border p-4 ${
                    product.active
                      ? 'border-zinc-800 bg-brand-surface'
                      : 'border-zinc-800/50 bg-zinc-950 opacity-60'
                  }`}
                >
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate font-bold text-white">
                        {product.name}
                      </p>
                      <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-bold uppercase text-zinc-300">
                        {product.category}
                      </span>
                    </div>
                    <p className="truncate text-xs text-zinc-400">
                      {product.description}
                    </p>
                    <p className="mt-1 text-xs font-bold text-brand-yellow">
                      {product.displayPrice} (Simulação: R$ {product.price.toFixed(2)})
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onToggleActive(product.id, !product.active)}
                      className="rounded-lg border border-zinc-700 p-2 text-zinc-300 hover:border-brand-yellow hover:text-brand-yellow"
                      title={product.active ? 'Desativar produto' : 'Ativar produto'}
                    >
                      {product.active ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEditProduct(product)}
                      className="rounded-lg border border-zinc-700 p-2 text-zinc-300 hover:border-brand-yellow hover:text-brand-yellow"
                      title="Editar"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteProduct(product.id)}
                      className="rounded-lg border border-zinc-700 p-2 text-zinc-400 hover:border-brand-red hover:text-brand-red"
                      title="Excluir"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA: CATEGORIAS */}
        {activeTab === 'categories' && (
          <div className="max-w-xl rounded-2xl border border-zinc-800 bg-brand-surface p-6">
            <h2 className="font-display text-lg font-bold uppercase text-brand-yellow">
              Gerenciar Categorias
            </h2>
            <form onSubmit={handleAddCat} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Nome da nova categoria..."
                className="flex-1 rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
              <button
                type="submit"
                className="rounded-xl bg-brand-red px-5 py-2.5 text-sm font-bold text-white hover:bg-red-500"
              >
                Adicionar
              </button>
            </form>

            <div className="mt-6 space-y-2">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-xl border border-zinc-800 bg-brand-black px-4 py-3"
                >
                  <span className="text-sm font-semibold text-white">
                    {cat.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => onDeleteCategory(cat.id)}
                    className="text-zinc-500 hover:text-brand-red"
                    aria-label="Excluir categoria"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA: CONFIGURAÇÕES DA LOJA */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveStore}
            className="max-w-2xl space-y-4 rounded-2xl border border-zinc-800 bg-brand-surface p-6"
          >
            <h2 className="font-display text-lg font-bold uppercase text-brand-yellow">
              Configurações da Lanchonete
            </h2>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">
                Nome da Lanchonete
              </label>
              <input
                type="text"
                value={storeForm.storeName}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, storeName: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">
                Texto da Logo
              </label>
              <input
                type="text"
                value={storeForm.logoText}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, logoText: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">
                WhatsApp para Pedidos (somente números, com 55 + DDD)
              </label>
              <input
                type="text"
                value={storeForm.whatsappNumber}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, whatsappNumber: e.target.value })
                }
                placeholder="5532999999999"
                className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">
                Horário de Funcionamento
              </label>
              <input
                type="text"
                value={storeForm.openingHours}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, openingHours: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-zinc-300">
                Endereço
              </label>
              <input
                type="text"
                value={storeForm.address}
                onChange={(e) =>
                  setStoreForm({ ...storeForm, address: e.target.value })
                }
                className="w-full rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm text-white outline-none focus:border-brand-yellow"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-sm font-bold text-white hover:bg-red-500"
            >
              <Save className="h-4 w-4" />
              Salvar Configurações
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
