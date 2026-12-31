import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { GlideTabs } from '../components/common/GlideTabs';
import { PageMeta } from '../components/common/PageMeta';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { Lightbox } from '../components/gallery/Lightbox';
import { galleryData } from '../data/facilities';
import { setGalleryFilter } from '../redux/ui/uiSlice';
import { GALLERY_CATEGORIES } from '../utils/constants';

export function GalleryPage() {
  const dispatch = useDispatch();
  const galleryFilter = useSelector((state) => state.ui.galleryFilter);
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    galleryFilter === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === galleryFilter);

  const handleNavigate = (direction) => {
    if (!selectedItem || filteredItems.length === 0) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    const nextIndex = (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  };

  return (
    <>
      <PageMeta
        title="Photo Gallery"
        description="Browse real photos of Stay Now Hotel rooms, Stay Now Kitchen dining room, banquet facilities, and Bhubaneswar surroundings."
      />

      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80"
          alt="Stay Now Hotel exterior and courtyard gallery"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">Photo Gallery</h1>
          <p className="mt-2 max-w-2xl text-sm text-cream-100">
            Take a look inside our rooms, in-house kitchen, banquet space, and neighborhood.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 inline-block">
          <GlideTabs
            tabs={GALLERY_CATEGORIES}
            activeTab={galleryFilter}
            onChange={(category) => dispatch(setGalleryFilter(category))}
            ariaLabel="Gallery categories"
          />
        </div>

        <GalleryGrid items={filteredItems} onSelectItem={setSelectedItem} />
      </section>

      <Lightbox
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
