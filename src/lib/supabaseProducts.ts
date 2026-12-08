import { DEFAULT_CATALOG } from '../data/catalog';
import {
  BoutiqueCategory,
  MainSection,
  ProductItem,
} from '../types/boutique';
import { getSupabaseClient } from './supabase';
import {
  dataUrlToCompressedWebP,
  deleteBoutiqueMediaByUrl,
  uploadProductImageToStorage,
} from './supabaseStorage';

interface ProductRow {
  id: string;
  title: string;
  subcategory: string;
  main_section: string;
  category: string;
  starting_price: number | string | null;
  price_label: string;
  description: string | null;
  badge: string | null;
  turnaround: string | null;
  image: string | null;
  featured: boolean | null;
  active: boolean | null;
  contact_redirect_only: boolean | null;
  created_at?: string;
}

const LEGACY_CATALOG_STORAGE_KEY = 'sirigowri_catalog_v3';

export function mapRowToProduct(row: ProductRow): ProductItem {
  return {
    id: row.id,
    title: row.title,
    subcategory: row.subcategory || '',
    mainSection: row.main_section as MainSection,
    category: row.category as BoutiqueCategory,
    startingPrice: Number(row.starting_price ?? 0),
    priceLabel: row.price_label || '',
    description: row.description || '',
    badge: row.badge || '',
    turnaround: row.turnaround || '2–7 days',
    image: row.image || 'media/products/custom-blouses-collection.jpeg',
    featured: Boolean(row.featured),
    active: row.active !== false,
    contactRedirectOnly: Boolean(row.contact_redirect_only),
  };
}

export function mapProductToRow(item: ProductItem): Omit<ProductRow, 'created_at'> {
  return {
    id: item.id,
    title: item.title.trim(),
    subcategory: (item.subcategory || '').trim(),
    main_section: item.mainSection,
    category: item.category,
    starting_price: Number(item.startingPrice || 0),
    price_label: item.priceLabel.trim(),
    description: item.description || '',
    badge: item.badge || '',
    turnaround: item.turnaround || '2–7 days',
    image: item.image || '',
    featured: Boolean(item.featured),
    active: item.active !== false,
    contact_redirect_only: Boolean(item.contactRedirectOnly),
  };
}

export async function fetchProductsFromSupabase(options?: {
  includeInactive?: boolean;
}): Promise<ProductItem[]> {
  const supabase = getSupabaseClient();
  let query = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
    .order('id', { ascending: true });

  if (!options?.includeInactive) {
    query = query.eq('active', true);
  }

  const { data, error } = await query;
  if (error) {
    throw new Error(error.message);
  }

  return ((data || []) as ProductRow[]).map(mapRowToProduct);
}

export async function insertProductInSupabase(item: ProductItem): Promise<ProductItem> {
  const supabase = getSupabaseClient();
  const payload = mapProductToRow(item);

  const { data, error } = await supabase
    .from('products')
    .insert(payload)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToProduct(data as ProductRow);
}

export async function updateProductInSupabase(
  updated: ProductItem,
  previousImageUrl?: string
): Promise<ProductItem> {
  const supabase = getSupabaseClient();
  const payload = mapProductToRow(updated);

  const { data, error } = await supabase
    .from('products')
    .update(payload)
    .eq('id', updated.id)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (previousImageUrl && previousImageUrl !== updated.image) {
    await deleteBoutiqueMediaByUrl(previousImageUrl);
  }

  return mapRowToProduct(data as ProductRow);
}

export async function deleteProductFromSupabase(
  id: string,
  imageUrl?: string
): Promise<void> {
  const supabase = getSupabaseClient();
  const { error } = await supabase.from('products').delete().eq('id', id);

  if (error) {
    throw new Error(error.message);
  }

  if (imageUrl) {
    await deleteBoutiqueMediaByUrl(imageUrl);
  }
}

export function getLegacyLocalStorageProducts(): ProductItem[] {
  try {
    const raw = localStorage.getItem(LEGACY_CATALOG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ProductItem[]) : [];
  } catch {
    return [];
  }
}

/**
 * One-time seed / import: inserts `DEFAULT_CATALOG` (and optional custom localStorage items)
 * into `public.products`, preserving text IDs without overwriting existing rows.
 */
export async function seedProductsToSupabase(options?: {
  includeLegacyLocalStorage?: boolean;
  overwriteExisting?: boolean;
}): Promise<{ insertedCount: number; totalProcessed: number }> {
  const supabase = getSupabaseClient();

  const mergedMap = new Map<string, ProductItem>();
  for (const item of DEFAULT_CATALOG) {
    mergedMap.set(item.id, item);
  }

  if (options?.includeLegacyLocalStorage) {
    const legacy = getLegacyLocalStorageProducts();
    for (const item of legacy) {
      if (!item?.id) continue;
      let normalizedImage = item.image;
      if (normalizedImage && normalizedImage.startsWith('data:')) {
        try {
          const blob = await dataUrlToCompressedWebP(normalizedImage);
          normalizedImage = await uploadProductImageToStorage(item.id, blob);
        } catch {
          normalizedImage = 'media/products/custom-blouses-collection.jpeg';
        }
      }
      mergedMap.set(item.id, { ...item, image: normalizedImage });
    }
  }

  const rows = Array.from(mergedMap.values()).map(mapProductToRow);

  if (options?.overwriteExisting) {
    const { data, error } = await supabase
      .from('products')
      .upsert(rows, { onConflict: 'id' })
      .select('id');
    if (error) throw new Error(error.message);
    return { insertedCount: data?.length ?? rows.length, totalProcessed: rows.length };
  }

  const { data: existingRows, error: existingErr } = await supabase
    .from('products')
    .select('id');
  if (existingErr) throw new Error(existingErr.message);

  const existingIds = new Set((existingRows || []).map((r: { id: string }) => r.id));
  const missingRows = rows.filter((r) => !existingIds.has(r.id));

  if (missingRows.length === 0) {
    return { insertedCount: 0, totalProcessed: rows.length };
  }

  const { data, error } = await supabase
    .from('products')
    .insert(missingRows)
    .select('id');

  if (error) {
    throw new Error(error.message);
  }

  return {
    insertedCount: data?.length ?? missingRows.length,
    totalProcessed: rows.length,
  };
}

export async function replaceCatalogInSupabase(
  items: ProductItem[]
): Promise<{ count: number }> {
  const supabase = getSupabaseClient();
  const rows = items.map(mapProductToRow);

  const { data, error } = await supabase
    .from('products')
    .upsert(rows, { onConflict: 'id' })
    .select('id');

  if (error) {
    throw new Error(error.message);
  }

  return { count: data?.length ?? rows.length };
}
