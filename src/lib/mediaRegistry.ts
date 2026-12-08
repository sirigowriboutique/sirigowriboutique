import { DiscoveredMediaAsset } from '../types/boutique';

// Automatically scan local media/ and photos/ folders at compile/dev time.
// Any new images or videos dropped into media/* or photos/* are discovered here.
const mediaGlobs = import.meta.glob(
  '/media/**/*.{png,jpg,jpeg,webp,avif,mp4,webm,mov,PNG,JPG,JPEG,WEBP,MP4,WEBM,MOV}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const photoGlobs = import.meta.glob(
  '/photos/**/*.{png,jpg,jpeg,webp,avif,mp4,webm,mov,PNG,JPG,JPEG,WEBP,MP4,WEBM,MOV}',
  { eager: true, import: 'default' }
) as Record<string, string>;

const VIDEO_EXTS = ['.mp4', '.webm', '.mov'];

function classifyFolder(cleanKey: string): DiscoveredMediaAsset['folder'] {
  if (cleanKey.startsWith('media/logo/')) return 'logo';
  if (cleanKey.startsWith('media/hero/')) return 'hero';
  if (cleanKey.startsWith('media/shop/')) return 'shop';
  if (cleanKey.startsWith('media/products/')) return 'products';
  if (cleanKey.startsWith('media/making-process/')) return 'making-process';
  if (cleanKey.startsWith('photos/')) return 'photos';
  return 'other';
}

function buildRegistry(): DiscoveredMediaAsset[] {
  const combined: Record<string, string> = { ...photoGlobs, ...mediaGlobs };
  return Object.entries(combined)
    .map(([rawPath, url]) => {
      const cleanKey = rawPath.replace(/^\/+/, '');
      const filename = cleanKey.split('/').pop() || cleanKey;
      const lower = filename.toLowerCase();
      const kind: 'image' | 'video' = VIDEO_EXTS.some((ext) => lower.endsWith(ext))
        ? 'video'
        : 'image';

      return {
        key: cleanKey,
        folder: classifyFolder(cleanKey),
        filename,
        url,
        kind,
      };
    })
    .sort((a, b) => a.key.localeCompare(b.key));
}

export const DISCOVERED_MEDIA: DiscoveredMediaAsset[] = buildRegistry();

export function resolveMediaUrl(keyOrUrl: string | undefined): string | undefined {
  if (!keyOrUrl) return undefined;
  if (
    keyOrUrl.startsWith('data:') ||
    keyOrUrl.startsWith('http://') ||
    keyOrUrl.startsWith('https://') ||
    keyOrUrl.startsWith('blob:')
  ) {
    return keyOrUrl;
  }

  const normalized = keyOrUrl.replace(/^\/+/, '');
  const exact = DISCOVERED_MEDIA.find((m) => m.key === normalized);
  if (exact) return exact.url;

  const targetFilename = normalized.split('/').pop()?.toLowerCase();
  const byFilename = DISCOVERED_MEDIA.find(
    (m) => m.filename.toLowerCase() === targetFilename
  );
  if (byFilename) return byFilename.url;

  // Fallback: match ignoring file extension (e.g. .jpg replaced with .jpeg/.png/.webp)
  const stripExt = (value: string) => value.replace(/\.[^/.]+$/, '').toLowerCase();
  const baseKey = stripExt(normalized);
  const byBaseKey = DISCOVERED_MEDIA.find((m) => stripExt(m.key) === baseKey);
  if (byBaseKey) return byBaseKey.url;

  const baseFilename = targetFilename ? stripExt(targetFilename) : undefined;
  const byBaseFilename = baseFilename
    ? DISCOVERED_MEDIA.find((m) => stripExt(m.filename) === baseFilename)
    : undefined;
  return byBaseFilename?.url;
}

export function getLogoAsset(): DiscoveredMediaAsset | undefined {
  return (
    DISCOVERED_MEDIA.find((m) => m.folder === 'logo' && m.kind === 'image') ||
    DISCOVERED_MEDIA.find((m) => m.filename.includes('11.33.52'))
  );
}

export function getHeroAssets(): DiscoveredMediaAsset[] {
  const heroes = DISCOVERED_MEDIA.filter((m) => m.folder === 'hero' && m.kind === 'image');
  if (heroes.length > 0) return heroes;
  return DISCOVERED_MEDIA.filter((m) => m.folder === 'products' && m.kind === 'image').slice(0, 2);
}

export function getShopAssets(): DiscoveredMediaAsset[] {
  return DISCOVERED_MEDIA.filter((m) => m.folder === 'shop' && m.kind === 'image');
}

export function getProductAssets(): DiscoveredMediaAsset[] {
  return DISCOVERED_MEDIA.filter(
    (m) => (m.folder === 'products' || m.folder === 'hero') && m.kind === 'image'
  );
}

export function getMakingProcessAssets(): {
  images: DiscoveredMediaAsset[];
  videos: DiscoveredMediaAsset[];
} {
  const all = DISCOVERED_MEDIA.filter((m) => m.folder === 'making-process');
  return {
    images: all.filter((m) => m.kind === 'image'),
    videos: all.filter((m) => m.kind === 'video'),
  };
}
