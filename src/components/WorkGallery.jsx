import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

const customTitles = {
  'WEHUB1.jpg': 'WeHub - Promotional Campaign',
  'WhatsApp Image 2026-06-16 at 16.20.32 (1).jpeg': 'Creative Poster Design',
  'visual-media-showcase.mp4': 'Visual Media Showcase',
  'gun_1.mp4': 'Maya Weapon Animation',
  'dotnkey 3.png': 'Dot & Key - Campaign Poster',
  'jbl.png': 'JBL - Product Advertisement',
  'kum.png': 'Kum - Creative Poster',
  'maazaiuytre.png': 'Visual Campaign Design',
  'mangalapuram.png': 'Mangalapuram - Promotional Design',
  'nestcafe2.png': 'Nest Cafe - Brand Promotion',
  'POSTER 1.png': 'Editorial Poster Design',
  'poster11.jpg': 'Conceptual Poster Design',
  'pursuit of happiness.png': 'The Pursuit of Happiness',
  'realme.png': 'Realme - Product Campaign',
  'Screenshot 2026-08-08 150608.png': 'Digital Campaign Artwork',
  'Untitled-1.png': 'Experimental Graphic Composition',
  'blush.png': 'BLUSH - Fruit Soda Branding',
  'Blush Fruit Soda Ice-Cold Summer Assortment.png': 'BLUSH - Summer Campaign',
  'kaapi logo.jpg': 'KAAPI - Brand Identity',
  'Bifold_A4_Mockup_1.png': 'Brochure Design - Concept 01',
  'Bifold_A4_Mockup_2.png': 'Brochure Design - Concept 02',
  'Bifold_A4_Mockup_4.png': 'Brochure Design - Concept 03',
};

const galleryItems = [
  {
    category: 'Graphic design',
    items: [
      'graphic-design/Posters/WEHUB1.jpg',
      'graphic-design/Posters/WhatsApp Image 2026-06-16 at 16.20.32 (1).jpeg',
      'graphic-design/Posters/dotnkey 3.png',
      'graphic-design/Posters/jbl.png',
      'graphic-design/Posters/kum.png',
      'graphic-design/Posters/maazaiuytre.png',
      'graphic-design/Posters/mangalapuram.png',
      'graphic-design/Posters/nestcafe2.png',
      'graphic-design/Posters/POSTER 1.png',
      'graphic-design/Posters/poster11.jpg',
      'graphic-design/Posters/pursuit of happiness.png',
      'graphic-design/Posters/realme.png',
      'graphic-design/Posters/Screenshot 2026-08-08 150608.png',
      'graphic-design/Posters/Untitled-1.png',
      'graphic-design/Brand identities/blush/blush.png',
      'graphic-design/Brand identities/blush/Blush Fruit Soda Ice-Cold Summer Assortment.png',
      'graphic-design/Brand identities/Kaapi/kaapi logo.jpg',
      'graphic-design/brochures/Bifold_A4_Mockup_1.png',
      'graphic-design/brochures/Bifold_A4_Mockup_2.png',
      'graphic-design/brochures/Bifold_A4_Mockup_4.png',
    ],
  },
  {
    category: '3D art',
    items: [
      '3d-art/3D/BLENDER/IMG-20241130-WA0013.jpg',
      '3d-art/3D/BLENDER/IMG-20241201-WA0001.jpg',
      '3d-art/3D/BLENDER/IMG-20241201-WA0002.jpg',
      '3d-art/3D/BLENDER/IMG-20241201-WA0003.jpg',
      '3d-art/3D/BLENDER/Machine 2.png',
      '3d-art/3D/BLENDER/Machine.png',
      '3d-art/3D/BLENDER/out1.png',
      '3d-art/3D/BLENDER/perfumerender.png',
      '3d-art/3D/BLENDER/robot3.jpg',
      '3d-art/3D/BLENDER/robott.png',
      '3d-art/3D/BLENDER/robott1.png',
      '3d-art/3D/BLENDER/sinu uyir 3.png',
      '3d-art/3D/BLENDER/untitled2.png',
      '3d-art/3D/BLENDER/untitled3.png',
      '3d-art/3D/AUTODESK MAYA/gun1.png',
      '3d-art/3D/AUTODESK MAYA/gunnn.jpg',
      '3d-art/3D/AUTODESK MAYA/oiuhygfgh.jpg',
      '3d-art/3D/AUTODESK MAYA/rytyuggsd.jpg',
      '3d-art/3D/AUTODESK MAYA/sciiiiifii.jpg',
      '3d-art/3D/AUTODESK MAYA/tyurtyu.jpg',
      '3d-art/sculpting/Screenshot 2025-08-23 185545.png',
      '3d-art/sculpting/Screenshot 2025-08-23 185836.png',
      '3d-art/sculpting/Screenshot 2025-08-23 185913.png',
    ],
  },
  {
    category: 'Motion graphics',
    items: [
      { path: 'motion-graphics/Tohani_Switch Commercial.mp4', type: 'video' },
      {
        path: '3d-art/3D/AUTODESK MAYA/gun_1.mp4',
        type: 'youtube',
        youtubeId: 'jkxNTrkKT9Q',
      },
      { path: 'motion-graphics/visual-media-showcase.mp4', type: 'video' },
    ],
  },
  {
    category: 'Unreal Engine',
    items: [
      {
        path: '3d-art/Unreal engine/Forsaken depth .mp4',
        type: 'youtube',
        youtubeId: '6zHF80aC2_8',
      },
      {
        path: '3d-art/Unreal engine/arcane empire.mp4',
        type: 'youtube',
        youtubeId: 'F-fFcO_fYqs',
      },
      {
        path: '3d-art/Unreal engine/silent currents.mp4',
        type: 'youtube',
        youtubeId: 'Qor_XmKRSa8',
      },
    ],
  },
].flatMap(({ category, items }) =>
  items.map((item) => ({
    ... (typeof item === 'string' ? { path: item } : item),
    category,
  })),
);

const getTitle = (path) => {
  const filename = path.split('/').pop();

  return customTitles[filename]
    || filename
      .replace(/\.[^/.]+$/, '')
      .replace(/[_-]/g, ' ')
      .replace(/WhatsApp Image/gi, 'Creative Artwork')
      .replace(/Screenshot/gi, 'Digital Artwork')
      .replace(/Untitled/gi, 'Visual Composition');
};

const getAssetUrl = (path) => `/works/${path.split('/').map(encodeURIComponent).join('/')}`;
const getYoutubeThumbnail = (youtubeId) => `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

const getDescription = (item) => {
  const title = getTitle(item.path);
  const descriptions = {
    'Graphic design': `${title} uses visual hierarchy, color direction, and expressive campaign storytelling to create a memorable design.`,
    '3D art': `${title} explores form, materials, lighting, and atmosphere to build an immersive digital world.`,
    'Motion graphics': `${title} combines rhythm, movement, transitions, and cinematic energy into an engaging visual sequence.`,
    'Unreal Engine': `${title} builds a cinematic real-time environment with atmospheric lighting, scale, and game-world detail.`,
  };

  return descriptions[item.category];
};

export default function WorkGallery() {
  const categories = ['All', ...new Set(galleryItems.map((item) => item.category))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);
  const selectedItem = selectedIndex === null ? null : visibleItems[selectedIndex];

  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleKeys = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index + 1) % visibleItems.length);
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((index) => (index - 1 + visibleItems.length) % visibleItems.length);
      }
    };

    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [selectedItem, visibleItems.length]);

  useEffect(() => {
    setSelectedIndex(null);
  }, [activeCategory]);

  return (
    <div className="work-gallery space-y-4">
      <div className="gallery-tabs flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
        {categories.map((category, index) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            style={{ '--tab-delay': `${index * 55}ms` }}
            className={`gallery-tab rounded-full border px-3 py-1.5 text-xs transition-colors ${
              activeCategory === category
                ? 'border-white bg-white text-neutral-900'
                : 'border-white/20 bg-white/5 text-white/70 hover:border-white/50 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={`gallery-grid grid grid-cols-2 gap-3 sm:grid-cols-3 ${
        activeCategory === 'Unreal Engine' ? 'unreal-grid' : ''
      }`}>
        {visibleItems.map((item, index) => {
          const title = getTitle(item.path);
          const description = getDescription(item);
          const assetUrl = getAssetUrl(item.path);

          const isUnrealEngine = item.category === 'Unreal Engine';

          return (
            <button
              key={item.path}
              type="button"
              onClick={() => setSelectedIndex(index)}
              style={{ '--card-delay': `${Math.min(index, 11) * 45}ms` }}
              className={`gallery-card group relative aspect-square overflow-hidden rounded-xl border bg-black/20 text-left focus:outline-none focus:ring-2 focus:ring-white ${
                isUnrealEngine ? 'unreal-card border-orange-300/30' : 'border-white/10'
              }`}
              aria-label={`Open ${title}`}
            >
              {item.type === 'youtube' ? (
                <img
                  src={getYoutubeThumbnail(item.youtubeId)}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : item.type === 'video' ? (
                <video
                  src={assetUrl}
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <img
                  src={assetUrl}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              )}
              {isUnrealEngine && (
                <span className="unreal-badge absolute left-2 top-2 z-10 rounded-full border border-orange-200/30 bg-orange-950/70 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-orange-100">
                  Unreal Engine
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-3 pb-2 pt-8 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                <span className="block text-xs">{title}</span>
                <span className="mt-1 block truncate text-[10px] leading-relaxed text-white/70">{description}</span>
              </span>
            </button>
          );
        })}
      </div>

      {selectedItem && createPortal(
        <div
          className="lightbox-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={getTitle(selectedItem.path)}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className={`lightbox-content relative flex max-h-[90vh] max-w-5xl flex-col items-center ${
              selectedItem.category === 'Unreal Engine' ? 'unreal-lightbox' : ''
            }`}
            onClick={(event) => event.stopPropagation()}
          >
            {selectedItem.type === 'youtube' ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${selectedItem.youtubeId}?autoplay=1&rel=0`}
                title={getTitle(selectedItem.path)}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="aspect-video w-[min(90vw,960px)] rounded-xl border-0 shadow-2xl"
              />
            ) : selectedItem.type === 'video' ? (
              <video
                src={getAssetUrl(selectedItem.path)}
                controls
                autoPlay
                playsInline
                className="block max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            ) : (
              <img
                src={getAssetUrl(selectedItem.path)}
                alt={getTitle(selectedItem.path)}
                className="block max-h-[80vh] max-w-full rounded-xl object-contain shadow-2xl"
              />
            )}
            <div className="mt-3 max-w-2xl text-center">
              <p className="text-sm font-medium text-white">{getTitle(selectedItem.path)}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/65">{getDescription(selectedItem)}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="lightbox-close absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg text-black shadow-lg"
              aria-label="Close preview"
            >
              ×
            </button>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
