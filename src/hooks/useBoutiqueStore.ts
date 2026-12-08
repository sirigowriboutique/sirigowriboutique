import { useCallback, useEffect, useState } from 'react';
import { InquiryCartItem, ProductItem } from '../types/boutique';
import { isSupabaseConfigured, supabase, supabaseConfigError } from '../lib/supabase';
import {
  deleteProductFromSupabase,
  fetchProductsFromSupabase,
  insertProductInSupabase,
  replaceCatalogInSupabase,
  seedProductsToSupabase,
  updateProductInSupabase,
} from '../lib/supabaseProducts';

const INQUIRY_CART_STORAGE_KEY = 'sirigowri_inquiry_cart_v1';

export interface UseBoutiqueStoreOptions {
  includeInactive?: boolean;
  fetchCatalog?: boolean;
}

function safeLoadInquiryCart(): InquiryCartItem[] {
  try {
    const raw = localStorage.getItem(INQUIRY_CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useBoutiqueStore(options: UseBoutiqueStoreOptions = {}) {
  const { includeInactive = false, fetchCatalog = true } = options;

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState<boolean>(fetchCatalog);
  const [error, setError] = useState<string | null>(null);
  const [inquiryCart, setInquiryCart] = useState<InquiryCartItem[]>(safeLoadInquiryCart);

  const refreshProducts = useCallback(async () => {
    if (!fetchCatalog) {
      setLoading(false);
      return;
    }

    if (!isSupabaseConfigured) {
      setError(supabaseConfigError || 'Supabase is not configured.');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const items = await fetchProductsFromSupabase({ includeInactive });
      setProducts(items);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to load boutique designs.';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [fetchCatalog, includeInactive]);

  useEffect(() => {
    void refreshProducts();
  }, [refreshProducts]);

  // Realtime sync so storefront & open tabs reflect Supabase edits automatically
  useEffect(() => {
    if (!fetchCatalog || !supabase) return;
    const client = supabase;

    const channel = client
      .channel(`products-feed-${includeInactive ? 'admin' : 'public'}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        () => {
          void fetchProductsFromSupabase({ includeInactive })
            .then((items) => setProducts(items))
            .catch(() => {
              // Keep existing state if background refresh fails
            });
        }
      )
      .subscribe();

    return () => {
      void client.removeChannel(channel);
    };
  }, [fetchCatalog, includeInactive]);

  useEffect(() => {
    try {
      localStorage.setItem(INQUIRY_CART_STORAGE_KEY, JSON.stringify(inquiryCart));
    } catch {
      // ignore storage quota errors gracefully
    }
  }, [inquiryCart]);

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === INQUIRY_CART_STORAGE_KEY) {
        setInquiryCart(safeLoadInquiryCart());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const addProduct = useCallback(async (item: ProductItem): Promise<ProductItem> => {
    const created = await insertProductInSupabase(item);
    setProducts((prev) => [created, ...prev.filter((p) => p.id !== created.id)]);
    return created;
  }, []);

  const updateProduct = useCallback(
    async (updated: ProductItem, previousImageUrl?: string): Promise<ProductItem> => {
      const saved = await updateProductInSupabase(updated, previousImageUrl);
      setProducts((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
      return saved;
    },
    []
  );

  const deleteProduct = useCallback(
    async (id: string, imageUrl?: string): Promise<void> => {
      await deleteProductFromSupabase(id, imageUrl);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    },
    []
  );

  const seedDefaultCatalog = useCallback(
    async (opts?: { includeLegacyLocalStorage?: boolean; overwriteExisting?: boolean }) => {
      const result = await seedProductsToSupabase(opts);
      await refreshProducts();
      return result;
    },
    [refreshProducts]
  );

  const importCatalogItems = useCallback(
    async (nextProducts: ProductItem[]) => {
      const result = await replaceCatalogInSupabase(nextProducts);
      await refreshProducts();
      return result;
    },
    [refreshProducts]
  );

  const addToInquiryCart = useCallback((entry: Omit<InquiryCartItem, 'id'>) => {
    const entryId = entry.productId;
    setInquiryCart((prev) => {
      const existing = prev.find((item) => item.id === entryId);
      if (existing) {
        return prev.map((item) =>
          item.id === entryId
            ? {
                ...item,
                quantity: item.quantity + entry.quantity,
                note: entry.note ? entry.note : item.note,
              }
            : item
        );
      }
      return [...prev, { ...entry, id: entryId }];
    });
  }, []);

  const updateCartItemQuantity = useCallback((id: string, delta: number) => {
    setInquiryCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromInquiryCart = useCallback((id: string) => {
    setInquiryCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearInquiryCart = useCallback(() => {
    setInquiryCart([]);
  }, []);

  const totalInquiryCount = inquiryCart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    products,
    loading,
    error,
    refreshProducts,
    inquiryCart,
    totalInquiryCount,
    addProduct,
    updateProduct,
    deleteProduct,
    seedDefaultCatalog,
    importCatalogItems,
    addToInquiryCart,
    updateCartItemQuantity,
    removeFromInquiryCart,
    clearInquiryCart,
  };
}
