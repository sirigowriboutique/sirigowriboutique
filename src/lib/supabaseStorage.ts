import { BOUTIQUE_MEDIA_BUCKET, getSupabaseBaseUrl, getSupabaseClient } from './supabase';

const MAX_TARGET_BYTES = 300 * 1024; // ~300 KB target for WebP uploads

export interface CompressedImageResult {
  blob: Blob;
  sizeBytes: number;
  width: number;
  height: number;
  mimeType: string;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode the selected image file.'));
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to encode image in browser.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

/**
 * Resize and compress a user-selected image in the browser to WebP under ~300 KB.
 */
export async function compressImageToWebP(
  file: File,
  maxBytes: number = MAX_TARGET_BYTES
): Promise<CompressedImageResult> {
  const img = await loadImageElement(file);
  const dimensionSteps = [1200, 960, 760, 600];
  const qualitySteps = [0.84, 0.74, 0.64, 0.52, 0.42];

  let bestBlob: Blob | null = null;
  let bestWidth = img.width;
  let bestHeight = img.height;

  for (const maxDim of dimensionSteps) {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context is unavailable in this browser.');
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, width, height);

    for (const quality of qualitySteps) {
      const blob = await canvasToBlob(canvas, 'image/webp', quality);
      bestBlob = blob;
      bestWidth = width;
      bestHeight = height;

      if (blob.size <= maxBytes) {
        return {
          blob,
          sizeBytes: blob.size,
          width,
          height,
          mimeType: blob.type || 'image/webp',
        };
      }
    }
  }

  if (!bestBlob) {
    throw new Error('Image compression failed.');
  }

  return {
    blob: bestBlob,
    sizeBytes: bestBlob.size,
    width: bestWidth,
    height: bestHeight,
    mimeType: bestBlob.type || 'image/webp',
  };
}

/**
 * Upload a compressed WebP Blob to `boutique-media` at `products/<id>-<timestamp>.webp`
 * and return its public URL.
 */
export async function uploadProductImageToStorage(
  productId: string,
  blob: Blob
): Promise<string> {
  const supabase = getSupabaseClient();
  const safeId = productId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64) || 'item';
  const ext = blob.type === 'image/jpeg' ? 'jpg' : 'webp';
  const objectPath = `products/${safeId}-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(BOUTIQUE_MEDIA_BUCKET)
    .upload(objectPath, blob, {
      contentType: blob.type || 'image/webp',
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Image upload failed: ${uploadError.message}`);
  }

  const { data } = supabase.storage
    .from(BOUTIQUE_MEDIA_BUCKET)
    .getPublicUrl(objectPath);

  if (!data?.publicUrl) {
    throw new Error('Uploaded image succeeded, but public URL could not be resolved.');
  }

  return data.publicUrl;
}

/**
 * Extract the bucket-relative object path if the URL belongs to our `boutique-media` bucket.
 */
export function extractBoutiqueStoragePath(imageUrl: string | undefined | null): string | null {
  if (!imageUrl || !imageUrl.startsWith('http')) return null;

  const baseUrl = getSupabaseBaseUrl();
  if (baseUrl && !imageUrl.startsWith(baseUrl)) {
    return null;
  }

  const marker = `/storage/v1/object/public/${BOUTIQUE_MEDIA_BUCKET}/`;
  const idx = imageUrl.indexOf(marker);
  if (idx === -1) return null;

  const rawPath = imageUrl.slice(idx + marker.length).split('?')[0];
  return rawPath ? decodeURIComponent(rawPath) : null;
}

/**
 * Delete a file from `boutique-media` if `imageUrl` points to a stored bucket object.
 */
export async function deleteBoutiqueMediaByUrl(
  imageUrl: string | undefined | null
): Promise<void> {
  const storagePath = extractBoutiqueStoragePath(imageUrl);
  if (!storagePath) return;

  const supabase = getSupabaseClient();
  const { error } = await supabase.storage
    .from(BOUTIQUE_MEDIA_BUCKET)
    .remove([storagePath]);

  if (error) {
    console.warn(`Failed to delete old storage object (${storagePath}):`, error.message);
  }
}

/**
 * Convert a legacy data:image/... URL into a compressed WebP Blob for migrating localStorage items.
 */
export async function dataUrlToCompressedWebP(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  const rawBlob = await res.blob();
  const file = new File([rawBlob], 'legacy-upload.jpg', {
    type: rawBlob.type || 'image/jpeg',
  });
  const compressed = await compressImageToWebP(file);
  return compressed.blob;
}
