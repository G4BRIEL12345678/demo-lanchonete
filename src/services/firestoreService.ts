import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase/config';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_STORE_SETTINGS,
} from '../data/demoData';
import type { CategoryItem, Product, StoreSettings } from '../types';

const LS_KEYS = {
  PRODUCTS: 'demo_lanchonete_products_v1',
  CATEGORIES: 'demo_lanchonete_categories_v1',
  SETTINGS: 'demo_lanchonete_settings_v1',
};

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignora erro de quota
  }
}

export async function fetchProducts(): Promise<Product[]> {
  if (!isFirebaseConfigured || !db) {
    return readLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  }

  const snap = await getDocs(collection(db, 'products'));
  if (snap.empty) {
    return INITIAL_PRODUCTS;
  }

  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }));
}

export async function saveProduct(product: Product): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    const current = readLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    const exists = current.some((p) => p.id === product.id);
    const updated = exists
      ? current.map((p) => (p.id === product.id ? product : p))
      : [product, ...current];
    writeLocal(LS_KEYS.PRODUCTS, updated);
    return;
  }

  const { id, ...payload } = product;
  await setDoc(doc(db, 'products', id), payload, { merge: true });
}

export async function removeProduct(productId: string): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    const current = readLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    writeLocal(
      LS_KEYS.PRODUCTS,
      current.filter((p) => p.id !== productId)
    );
    return;
  }

  await deleteDoc(doc(db, 'products', productId));
}

export async function toggleProductStatus(
  productId: string,
  active: boolean
): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    const current = readLocal<Product[]>(LS_KEYS.PRODUCTS, INITIAL_PRODUCTS);
    writeLocal(
      LS_KEYS.PRODUCTS,
      current.map((p) => (p.id === productId ? { ...p, active } : p))
    );
    return;
  }

  await updateDoc(doc(db, 'products', productId), { active });
}

export async function fetchCategories(): Promise<CategoryItem[]> {
  if (!isFirebaseConfigured || !db) {
    return readLocal<CategoryItem[]>(LS_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  }

  const q = query(collection(db, 'categories'), orderBy('order', 'asc'));
  const snap = await getDocs(q);
  if (snap.empty) {
    return INITIAL_CATEGORIES;
  }

  return snap.docs.map((d) => ({
    id: d.id,
    ...(d.data() as Omit<CategoryItem, 'id'>),
  }));
}

export async function saveCategory(category: CategoryItem): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    const current = readLocal<CategoryItem[]>(LS_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    const exists = current.some((c) => c.id === category.id);
    const updated = exists
      ? current.map((c) => (c.id === category.id ? category : c))
      : [...current, category];
    writeLocal(LS_KEYS.CATEGORIES, updated);
    return;
  }

  const { id, ...payload } = category;
  await setDoc(doc(db, 'categories', id), payload, { merge: true });
}

export async function removeCategory(categoryId: string): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    const current = readLocal<CategoryItem[]>(LS_KEYS.CATEGORIES, INITIAL_CATEGORIES);
    writeLocal(
      LS_KEYS.CATEGORIES,
      current.filter((c) => c.id !== categoryId)
    );
    return;
  }

  await deleteDoc(doc(db, 'categories', categoryId));
}

export async function fetchStoreSettings(): Promise<StoreSettings> {
  if (!isFirebaseConfigured || !db) {
    return readLocal<StoreSettings>(LS_KEYS.SETTINGS, INITIAL_STORE_SETTINGS);
  }

  const snap = await getDoc(doc(db, 'settings', 'store'));
  if (!snap.exists()) {
    return INITIAL_STORE_SETTINGS;
  }

  return snap.data() as StoreSettings;
}

export async function saveStoreSettings(settings: StoreSettings): Promise<void> {
  if (!isFirebaseConfigured || !db) {
    writeLocal(LS_KEYS.SETTINGS, settings);
    return;
  }

  await setDoc(doc(db, 'settings', 'store'), settings, { merge: true });
}
