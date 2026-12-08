import React, { useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Database,
  Download,
  Edit3,
  FolderOpen,
  Loader2,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  MAIN_SECTIONS,
  MainSection,
  ProductItem,
  SECTION_SUBCATEGORIES,
  sectionHasSubcategories,
} from '../types/boutique';
import { DISCOVERED_MEDIA, getLogoAsset } from '../lib/mediaRegistry';
import {
  isSupabaseConfigured,
  supabase,
  supabaseConfigError,
} from '../lib/supabase';
import {
  compressImageToWebP,
  uploadProductImageToStorage,
} from '../lib/supabaseStorage';
import { getLegacyLocalStorageProducts } from '../lib/supabaseProducts';
import { useBoutiqueStore } from '../hooks/useBoutiqueStore';
import { MediaFrame } from '../components/MediaFrame';

function generateAutoDesignTag(existingTitles: Set<string>): string {
  for (let i = 0; i < 10; i++) {
    const candidate = `SG-${Math.floor(1000 + Math.random() * 9000)}`;
    if (!existingTitles.has(candidate)) {
      return candidate;
    }
  }
  return `SG-${String(Date.now()).slice(-5)}`;
}

function createEmptyProduct(defaultSection: MainSection = 'Blouses'): ProductItem {
  const allowedSubcategories = SECTION_SUBCATEGORIES[defaultSection] || [];

  return {
    id: `sg-custom-${Date.now()}`,
    title: '',
    subcategory: allowedSubcategories[0] || '',
    mainSection: defaultSection,
    category: 'Customized blouses',
    startingPrice: 499,
    priceLabel: 'Starting at ₹499',
    description: '',
    badge: '',
    turnaround: '2–7 days',
    image: 'media/products/custom-blouses-collection.jpeg',
    featured: false,
    active: true,
    contactRedirectOnly: defaultSection === 'Bridal Customize',
  };
}

interface PendingImageUpload {
  blob: Blob;
  previewUrl: string;
  sizeBytes: number;
  width: number;
  height: number;
}

/**
 * Protected /admin route wrapper: only renders AdminDashboard when a valid Supabase Auth session exists.
 */
export const AdminPage: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');

  const logo = getLogoAsset();

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) {
          setAuthError(error.message);
        }
        setSession(data.session ?? null);
        setAuthLoading(false);
      })
      .catch((err: unknown) => {
        if (!mounted) return;
        setAuthError(err instanceof Error ? err.message : 'Could not verify session.');
        setAuthLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setSession(nextSession ?? null);
      setAuthLoading(false);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setAuthError(supabaseConfigError || 'Supabase is not configured.');
      return;
    }

    setAuthSubmitting(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim(),
      password: passwordInput,
    });

    setAuthSubmitting(false);

    if (error) {
      setAuthError(error.message || 'Invalid email or password.');
      return;
    }

    setPasswordInput('');
  };

  if (!isSupabaseConfigured) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md border border-[#E5E5E5] p-8 bg-white space-y-4">
          <div className="flex items-center gap-2 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <h1 className="font-editorial text-2xl font-medium text-black">
              Supabase Not Configured
            </h1>
          </div>
          <p className="text-xs text-[#555555] leading-relaxed">
            {supabaseConfigError} Add <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> in your environment variables and redeploy.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-black underline underline-offset-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Storefront</span>
          </Link>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4">
        <Loader2 className="w-6 h-6 animate-spin text-black" />
        <p className="text-xs uppercase tracking-[0.18em] text-[#555555] mt-3">
          Verifying Admin Session...
        </p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-white flex flex-col justify-center items-center px-4 py-12">
        <div className="w-full max-w-md border border-[#E5E5E5] p-8 bg-white space-y-6">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#555555] hover:text-black"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Storefront</span>
            </Link>
            <Lock className="w-4 h-4 text-black" />
          </div>

          <div className="flex items-center gap-3.5 pt-2">
            {logo && (
              <img
                src={logo.url}
                alt="Siri Gowri Boutique"
                className="w-12 h-12 rounded-full object-cover border border-[#E5E5E5]"
              />
            )}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#666666]">
                Owner Studio Access
              </p>
              <h1 className="font-editorial text-3xl font-medium text-black">
                Admin Login
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#444444] mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter admin email"
                autoComplete="email"
                className="w-full h-11 px-3.5 text-sm border border-[#E5E5E5] focus:border-black focus:outline-none"
                autoFocus
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#444444] mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
                className="w-full h-11 px-3.5 text-sm border border-[#E5E5E5] focus:border-black focus:outline-none"
              />
              {authError && <p className="text-xs text-red-700 mt-1.5">{authError}</p>}
            </div>

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full bg-black text-white py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#222222] disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              {authSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{authSubmitting ? 'Signing In...' : 'Sign In to Owner Manager'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <AdminDashboard session={session} />;
};

const AdminDashboard: React.FC<{ session: Session }> = ({ session }) => {
  const {
    products,
    loading,
    error,
    refreshProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    seedDefaultCatalog,
    importCatalogItems,
  } = useBoutiqueStore({ includeInactive: true, fetchCatalog: true });

  const [sectionFilter, setSectionFilter] = useState<'All' | MainSection>('All');
  const [editingItem, setEditingItem] = useState<ProductItem | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string>('');
  const [isNewItem, setIsNewItem] = useState(false);

  const [pendingUpload, setPendingUpload] = useState<PendingImageUpload | null>(null);
  const [compressingImage, setCompressingImage] = useState(false);
  const [savingItem, setSavingItem] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [busyItemId, setBusyItemId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [showMediaScanner, setShowMediaScanner] = useState(false);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const legacyCount = getLegacyLocalStorageProducts().length;

  useEffect(() => {
    return () => {
      if (pendingUpload?.previewUrl) {
        URL.revokeObjectURL(pendingUpload.previewUrl);
      }
    };
  }, [pendingUpload]);

  const clearPendingUpload = () => {
    if (pendingUpload?.previewUrl) {
      URL.revokeObjectURL(pendingUpload.previewUrl);
    }
    setPendingUpload(null);
  };

  const showToast = (msg: string) => {
    setStatusBanner(msg);
    setTimeout(() => setStatusBanner(null), 4000);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleOpenAdd = () => {
    clearPendingUpload();
    setActionError(null);
    setIsNewItem(true);
    setOriginalImageUrl('');
    setEditingItem(
      createEmptyProduct(sectionFilter === 'All' ? 'Blouses' : sectionFilter)
    );
  };

  const handleOpenEdit = (item: ProductItem) => {
    clearPendingUpload();
    setActionError(null);
    setIsNewItem(false);
    setOriginalImageUrl(item.image);
    setEditingItem({
      ...item,
      mainSection: item.mainSection || 'Blouses',
    });
  };

  const handleCloseModal = () => {
    if (savingItem) return;
    clearPendingUpload();
    setActionError(null);
    setEditingItem(null);
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !editingItem) return;

    setCompressingImage(true);
    setActionError(null);

    try {
      const compressed = await compressImageToWebP(file);
      clearPendingUpload();
      const previewUrl = URL.createObjectURL(compressed.blob);
      setPendingUpload({
        blob: compressed.blob,
        previewUrl,
        sizeBytes: compressed.sizeBytes,
        width: compressed.width,
        height: compressed.height,
      });
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Failed to compress selected image.'
      );
    } finally {
      setCompressingImage(false);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSavingItem(true);
    setActionError(null);

    try {
      let finalImageUrl = editingItem.image;

      if (pendingUpload) {
        finalImageUrl = await uploadProductImageToStorage(
          editingItem.id,
          pendingUpload.blob
        );
      }

      const hasSubcategories = sectionHasSubcategories(editingItem.mainSection);
      const allowedSubs = SECTION_SUBCATEGORIES[editingItem.mainSection] || [];
      const existingTitles = new Set(products.map((p) => p.title));
      const resolvedTitle =
        editingItem.title.trim() || generateAutoDesignTag(existingTitles);

      const cleanItem: ProductItem = {
        ...editingItem,
        title: resolvedTitle,
        subcategory: hasSubcategories
          ? (editingItem.subcategory || allowedSubs[0] || '').trim()
          : '',
        turnaround: editingItem.turnaround.trim() || '2–7 days',
        image: finalImageUrl,
        priceLabel: editingItem.contactRedirectOnly
          ? editingItem.priceLabel.trim() || 'Contact Us on WhatsApp'
          : editingItem.priceLabel.trim() ||
            `Starting at ₹${Number(editingItem.startingPrice || 0).toLocaleString('en-IN')}`,
      };

      if (isNewItem) {
        await addProduct(cleanItem);
        showToast(`Added "${cleanItem.title}" to ${cleanItem.mainSection}.`);
      } else {
        await updateProduct(cleanItem, originalImageUrl);
        showToast(`Updated "${cleanItem.title}".`);
      }

      clearPendingUpload();
      setEditingItem(null);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Could not save product to Supabase.'
      );
    } finally {
      setSavingItem(false);
    }
  };

  const handleToggleActive = async (item: ProductItem) => {
    setBusyItemId(item.id);
    setActionError(null);
    try {
      await updateProduct({ ...item, active: item.active === false });
      showToast(
        `"${item.title}" is now ${item.active === false ? 'Live' : 'Hidden'}.`
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update status.');
    } finally {
      setBusyItemId(null);
    }
  };

  const handleToggleFeatured = async (item: ProductItem) => {
    setBusyItemId(item.id);
    setActionError(null);
    try {
      await updateProduct({ ...item, featured: !item.featured });
      showToast(
        `"${item.title}" ${!item.featured ? 'marked Featured' : 'removed from Featured'}.`
      );
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to update featured flag.');
    } finally {
      setBusyItemId(null);
    }
  };

  const handleDeleteItem = async (item: ProductItem) => {
    if (!window.confirm(`Remove "${item.title}" from ${item.mainSection}?`)) return;
    setBusyItemId(item.id);
    setActionError(null);
    try {
      await deleteProduct(item.id, item.image);
      showToast(`Deleted "${item.title}".`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete item.');
    } finally {
      setBusyItemId(null);
    }
  };

  const handleSeedCatalog = async (includeLegacyLocalStorage: boolean) => {
    setSeeding(true);
    setActionError(null);
    try {
      const res = await seedDefaultCatalog({
        includeLegacyLocalStorage,
        overwriteExisting: false,
      });
      if (res.insertedCount === 0) {
        showToast('All default catalog items are already present in Supabase.');
      } else {
        showToast(`Inserted ${res.insertedCount} catalog items into Supabase.`);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to seed catalog.');
    } finally {
      setSeeding(false);
    }
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(products, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `siri-gowri-catalog-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported catalog JSON backup.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) {
          throw new Error('JSON must be an array of products');
        }
        const res = await importCatalogItems(parsed as ProductItem[]);
        showToast(`Synced ${res.count} products to Supabase from JSON backup.`);
      } catch (err) {
        setActionError(
          err instanceof Error
            ? err.message
            : 'Invalid JSON backup file. Please export a valid catalog JSON.'
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const discoveredImages = DISCOVERED_MEDIA.filter((m) => m.kind === 'image');
  const filteredProducts =
    sectionFilter === 'All'
      ? products
      : products.filter((p) => p.mainSection === sectionFilter);

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Admin Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#444444] hover:text-black"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Storefront</span>
            </Link>
            <div className="h-5 w-px bg-[#E5E5E5]" />
            <h1 className="font-editorial text-xl sm:text-2xl font-medium text-black">
              Siri Gowri Owner Manager
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => void refreshProducts()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-3 py-2 text-[11px] uppercase tracking-[0.12em] disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Sync</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-3 py-2 text-[11px] uppercase tracking-[0.12em]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {statusBanner && (
          <div className="border border-black bg-[#FAFAFA] px-4 py-3 flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 font-medium">
              <Check className="w-4 h-4" />
              {statusBanner}
            </span>
            <button type="button" onClick={() => setStatusBanner(null)}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(error || actionError) && (
          <div className="border border-red-300 bg-red-50 px-4 py-3 flex items-center justify-between gap-3 text-xs text-red-900">
            <span className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{actionError || error}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setActionError(null);
                void refreshProducts();
              }}
              className="border border-red-400 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] hover:bg-red-100 shrink-0"
            >
              Retry
            </button>
          </div>
        )}

        {/* Action Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E5E5]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#666666]">
              Signed in as {session.user.email} • {products.length} Database Items
            </p>
            <p className="text-xs text-[#555555] mt-1">
              Add or edit each section&apos;s item name, photo, starting price, and estimated
              completion time (ET). Saved directly to Supabase for all customers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-medium hover:bg-[#222222]"
            >
              <Plus className="w-4 h-4" />
              <span>Add Item to Section</span>
            </button>

            <button
              type="button"
              onClick={() => void handleSeedCatalog(false)}
              disabled={seeding}
              className="inline-flex items-center gap-1.5 border border-black px-4 py-2.5 text-xs uppercase tracking-[0.14em] hover:bg-black hover:text-white transition-colors disabled:opacity-50"
            >
              {seeding ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Database className="w-3.5 h-3.5" />
              )}
              <span>Seed Missing Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export JSON</span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import JSON</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportJson}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setShowMediaScanner((v) => !v)}
              className="inline-flex items-center gap-1.5 border border-[#E5E5E5] hover:border-black px-4 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Media ({DISCOVERED_MEDIA.length})</span>
            </button>
          </div>
        </div>

        {/* One-time Seed Prompt when Supabase table is empty */}
        {!loading && products.length === 0 && (
          <div className="border border-black bg-[#FAFAFA] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <Database className="w-5 h-5 text-black shrink-0 mt-0.5" />
              <div>
                <h2 className="font-editorial text-2xl font-medium text-black">
                  Your Supabase catalog is empty
                </h2>
                <p className="text-xs text-[#555555] mt-1 leading-relaxed">
                  Click below to run a one-time seed of your built-in boutique catalog
                  (Blouses, Lehenga, Kids Wear, Combopacks, Designer Work, and Bridal Customize)
                  into <code>public.products</code>.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void handleSeedCatalog(false)}
                disabled={seeding}
                className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-medium disabled:opacity-50"
              >
                {seeding && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Seed Default Boutique Catalog</span>
              </button>

              {legacyCount > 0 && (
                <button
                  type="button"
                  onClick={() => void handleSeedCatalog(true)}
                  disabled={seeding}
                  className="inline-flex items-center gap-2 border border-black bg-white text-black px-5 py-2.5 text-xs uppercase tracking-[0.15em] font-medium hover:bg-black hover:text-white transition-colors disabled:opacity-50"
                >
                  <span>Seed Defaults + Import {legacyCount} Saved Browser Items</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Filter Tabs by Sidebar Section */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            type="button"
            onClick={() => setSectionFilter('All')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] border whitespace-nowrap ${
              sectionFilter === 'All'
                ? 'bg-black text-white border-black font-medium'
                : 'bg-white text-[#222222] border-[#E5E5E5] hover:border-black'
            }`}
          >
            All Sections ({products.length})
          </button>
          {MAIN_SECTIONS.map((sec) => {
            const count = products.filter((p) => p.mainSection === sec).length;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.14em] border whitespace-nowrap ${
                  sectionFilter === sec
                    ? 'bg-black text-white border-black font-medium'
                    : 'bg-white text-[#222222] border-[#E5E5E5] hover:border-black'
                }`}
              >
                {sec} ({count})
              </button>
            );
          })}
        </div>

        {/* Scanned Local Media Folder Overview */}
        {showMediaScanner && (
          <div className="border border-[#E5E5E5] p-5 bg-[#FAFAFA] space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-editorial text-2xl font-medium">
                  Auto-Discovered Local Media Files
                </h2>
                <p className="text-xs text-[#555555]">
                  Files placed in <code>media/</code> or <code>photos/</code> are automatically
                  detected by Vite.
                </p>
              </div>
              <button type="button" onClick={() => setShowMediaScanner(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {DISCOVERED_MEDIA.map((m) => (
                <div key={m.key} className="border border-[#E5E5E5] bg-white p-2 text-[10px]">
                  {m.kind === 'image' ? (
                    <img src={m.url} alt={m.filename} className="w-full aspect-square object-cover" />
                  ) : (
                    <div className="w-full aspect-square bg-black text-white flex items-center justify-center uppercase">
                      Video
                    </div>
                  )}
                  <p className="mt-1.5 font-medium truncate">{m.filename}</p>
                  <p className="text-[#777777] uppercase">{m.folder}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Product List */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="border border-[#E5E5E5] bg-white p-4 flex gap-4 animate-pulse"
              >
                <div className="w-24 h-32 bg-[#F0F0F0] shrink-0" />
                <div className="flex-1 space-y-3 py-1">
                  <div className="h-3 bg-[#F0F0F0] w-1/2" />
                  <div className="h-5 bg-[#F0F0F0] w-3/4" />
                  <div className="h-3 bg-[#F0F0F0] w-2/3" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((item) => {
              const isBusy = busyItemId === item.id;
              return (
                <div
                  key={item.id}
                  className="border border-[#E5E5E5] bg-white p-4 flex gap-4 justify-between"
                >
                  <MediaFrame
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-32 shrink-0"
                    fallbackLabel={item.mainSection}
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#666666] truncate">
                          {item.subcategory
                            ? `${item.mainSection} • ${item.subcategory}`
                            : item.mainSection}
                        </span>
                        <span
                          className={`text-[10px] px-2 py-0.5 border shrink-0 ${
                            item.active === false
                              ? 'border-[#E5E5E5] text-[#888888]'
                              : 'border-black text-black'
                          }`}
                        >
                          {item.active === false ? 'Hidden' : 'Live'}
                        </span>
                      </div>
                      <h3 className="font-editorial text-xl font-medium text-black mt-1 truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs font-medium mt-0.5">
                        {item.priceLabel} • ET: {item.turnaround}
                      </p>
                      {item.description && (
                        <p className="text-[11px] text-[#666666] mt-1.5 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 pt-3 border-t border-[#F0F0F0] mt-3">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleOpenEdit(item)}
                        className="inline-flex items-center gap-1 border border-black px-2.5 py-1.5 text-[11px] uppercase tracking-[0.12em] hover:bg-black hover:text-white transition-colors disabled:opacity-50"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleActive(item)}
                        className="border border-[#E5E5E5] hover:border-black px-2.5 py-1.5 text-[11px] uppercase tracking-[0.12em] disabled:opacity-50"
                      >
                        {item.active === false ? 'Show' : 'Hide'}
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleToggleFeatured(item)}
                        title={item.featured ? 'Featured item' : 'Mark as featured'}
                        className={`border px-2 py-1.5 text-[11px] inline-flex items-center gap-1 disabled:opacity-50 ${
                          item.featured
                            ? 'border-black bg-black text-white'
                            : 'border-[#E5E5E5] text-[#666666] hover:border-black'
                        }`}
                      >
                        <Star className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => void handleDeleteItem(item)}
                        aria-label={`Delete ${item.title}`}
                        className="ml-auto text-[#777777] hover:text-red-700 p-1.5 disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Add / Edit Product Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
          <div className="bg-white border border-[#E5E5E5] w-full max-w-3xl max-h-[92vh] overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium">
                {isNewItem ? 'Add Section Item' : `Edit: ${editingItem.title}`}
              </h2>
              <button
                type="button"
                onClick={handleCloseModal}
                disabled={savingItem}
                className="p-1.5 border border-[#E5E5E5] hover:border-black disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {actionError && (
              <div className="border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{actionError}</span>
              </div>
            )}

            <form onSubmit={handleSaveProduct} className="space-y-5">
              {(() => {
                const showSubcategory = sectionHasSubcategories(editingItem.mainSection);
                const allowedSubs = SECTION_SUBCATEGORIES[editingItem.mainSection] || [];
                const subcategoryOptions =
                  editingItem.subcategory &&
                  !allowedSubs.includes(editingItem.subcategory)
                    ? [editingItem.subcategory, ...allowedSubs]
                    : allowedSubs;

                return (
                  <div
                    className={`grid grid-cols-1 ${
                      showSubcategory ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    } gap-4`}
                  >
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                        Category / Section *
                      </label>
                      <select
                        value={editingItem.mainSection}
                        onChange={(e) => {
                          const nextSec = e.target.value as MainSection;
                          const nextSubs = SECTION_SUBCATEGORIES[nextSec] || [];
                          setEditingItem({
                            ...editingItem,
                            mainSection: nextSec,
                            subcategory: nextSubs.length > 0 ? nextSubs[0] : '',
                            contactRedirectOnly: nextSec === 'Bridal Customize',
                          });
                        }}
                        className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none bg-white"
                      >
                        {MAIN_SECTIONS.map((sec) => (
                          <option key={sec} value={sec}>
                            {sec}
                          </option>
                        ))}
                      </select>
                    </div>

                    {showSubcategory && (
                      <div>
                        <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                          Subcategory *
                        </label>
                        <select
                          required
                          value={editingItem.subcategory || allowedSubs[0] || ''}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, subcategory: e.target.value })
                          }
                          className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none bg-white"
                        >
                          {subcategoryOptions.map((sub) => (
                            <option key={sub} value={sub}>
                              {sub}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                        {editingItem.mainSection === 'Combopacks'
                          ? 'Combopack Title (Optional)'
                          : 'Design / Photo Title (Optional)'}
                      </label>
                      <input
                        type="text"
                        value={editingItem.title}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, title: e.target.value })
                        }
                        placeholder={
                          editingItem.mainSection === 'Combopacks'
                            ? 'Leave blank for auto ID tag (e.g., SG-4821)'
                            : 'Leave blank for auto ID tag (e.g., SG-4821)'
                        }
                        className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })()}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                    Starting Price (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={editingItem.contactRedirectOnly}
                    value={editingItem.startingPrice}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setEditingItem({
                        ...editingItem,
                        startingPrice: val,
                        priceLabel: `Starting at ₹${val.toLocaleString('en-IN')}`,
                      });
                    }}
                    className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none disabled:bg-[#F5F5F5]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                    Display Price Label
                  </label>
                  <input
                    type="text"
                    value={editingItem.priceLabel}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, priceLabel: e.target.value })
                    }
                    placeholder="Starting at ₹499"
                    className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                    Estimated Time (ET) *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.turnaround}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, turnaround: e.target.value })
                    }
                    placeholder="e.g., 2–7 days or 7–15 days"
                    className="w-full h-10 px-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingItem.contactRedirectOnly)}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        contactRedirectOnly: e.target.checked,
                        priceLabel: e.target.checked
                          ? 'Contact Us on WhatsApp'
                          : `Starting at ₹${Number(
                              editingItem.startingPrice || 499
                            ).toLocaleString('en-IN')}`,
                      })
                    }
                    className="accent-black"
                  />
                  <span>WhatsApp Contact Redirect Only</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingItem.featured)}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        featured: e.target.checked,
                      })
                    }
                    className="accent-black"
                  />
                  <span>Featured</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingItem.active !== false}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        active: e.target.checked,
                      })
                    }
                    className="accent-black"
                  />
                  <span>Active (Visible to customers)</span>
                </label>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#444444] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={editingItem.description}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, description: e.target.value })
                  }
                  placeholder="Describe fabric, embroidery, lining, and fit..."
                  className="w-full p-3 text-xs border border-[#E5E5E5] focus:border-black focus:outline-none resize-none"
                />
              </div>

              {/* Image Upload to Supabase Storage OR Local Media Picker */}
              <div className="border border-[#E5E5E5] p-4 space-y-3 bg-[#FAFAFA]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-black font-medium">
                      Product Photo (Uploads compressed WebP to Supabase Storage)
                    </span>
                    {pendingUpload && (
                      <p className="text-[10px] text-emerald-800 mt-0.5">
                        Compressed WebP ready ({Math.round(pendingUpload.sizeBytes / 1024)} KB •{' '}
                        {pendingUpload.width}×{pendingUpload.height}px) — uploads on save
                      </p>
                    )}
                  </div>
                  <label className="cursor-pointer inline-flex items-center gap-1.5 bg-black text-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em]">
                    {compressingImage ? (
                      <Loader2 className="w-3 h-3 animate-spin" />
                    ) : (
                      <Upload className="w-3 h-3" />
                    )}
                    <span>{compressingImage ? 'Compressing...' : 'Upload Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={compressingImage || savingItem}
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="flex items-center gap-4">
                  <MediaFrame
                    src={pendingUpload ? pendingUpload.previewUrl : editingItem.image}
                    alt="Preview"
                    className="w-20 h-24 shrink-0 border border-[#E5E5E5]"
                  />
                  <div className="flex-1 space-y-2 min-w-0">
                    <input
                      type="text"
                      value={editingItem.image}
                      onChange={(e) => {
                        clearPendingUpload();
                        setEditingItem({ ...editingItem, image: e.target.value });
                      }}
                      placeholder="media/products/... or https://... public URL"
                      className="w-full h-9 px-3 text-xs border border-[#E5E5E5] bg-white"
                    />
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {discoveredImages.map((m) => (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => {
                            clearPendingUpload();
                            setEditingItem({ ...editingItem, image: m.key });
                          }}
                          className={`shrink-0 border p-0.5 ${
                            !pendingUpload && editingItem.image === m.key
                              ? 'border-black ring-1 ring-black'
                              : 'border-[#E5E5E5]'
                          }`}
                          title={m.key}
                        >
                          <img
                            src={m.url}
                            alt={m.filename}
                            className="w-10 h-12 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-[#E5E5E5]">
                <button
                  type="button"
                  disabled={savingItem}
                  onClick={handleCloseModal}
                  className="px-5 py-2.5 border border-[#E5E5E5] text-xs uppercase tracking-[0.14em] disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingItem || compressingImage}
                  className="px-6 py-2.5 bg-black text-white text-xs uppercase tracking-[0.16em] font-medium inline-flex items-center gap-2 disabled:opacity-60"
                >
                  {savingItem && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>
                    {savingItem
                      ? 'Saving...'
                      : isNewItem
                      ? 'Create Item'
                      : 'Save Changes'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
