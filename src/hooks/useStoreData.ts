import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_STORE_SETTINGS,
} from '../data/demoData';
import {
  fetchCategories,
  fetchProducts,
  fetchStoreSettings,
  removeCategory,
  removeProduct,
  saveCategory,
  saveProduct,
  saveStoreSettings,
  toggleProductStatus,
} from '../services/firestoreService';
import type { CategoryItem, Product, StoreSettings } from '../types';

export function useStoreData() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_CATEGORIES);
  const [settings, setSettings] = useState<StoreSettings>(INITIAL_STORE_SETTINGS);
  const [loading, setLoading] = useState<boolean>(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, cats, cfg] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchStoreSettings(),
      ]);
      setProducts(prods);
      setCategories(cats);
      setSettings(cfg);
    } catch (error) {
      console.error('Erro ao carregar dados da loja:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const upsertProduct = async (product: Product) => {
    await saveProduct(product);
    await loadAll();
  };

  const deleteProduct = async (productId: string) => {
    await removeProduct(productId);
    await loadAll();
  };

  const setProductActive = async (productId: string, active: boolean) => {
    await toggleProductStatus(productId, active);
    await loadAll();
  };

  const addCategory = async (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    const newCategory: CategoryItem = {
      id: `cat-${Date.now()}`,
      name: clean,
      order: categories.length + 1,
    };
    await saveCategory(newCategory);
    await loadAll();
  };

  const deleteCategory = async (categoryId: string) => {
    await removeCategory(categoryId);
    await loadAll();
  };

  const updateSettings = async (nextSettings: StoreSettings) => {
    await saveStoreSettings(nextSettings);
    await loadAll();
  };

  return {
    products,
    categories,
    settings,
    loading,
    upsertProduct,
    deleteProduct,
    setProductActive,
    addCategory,
    deleteCategory,
    updateSettings,
    reload: loadAll,
  };
}
