import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface GalleryItem {
  id: string | number;
  title: string;
  category: string;
  imageUrl?: string;
}

const defaultGalleryImages = [
  { id: '1', title: 'Server Infrastructure', category: 'Project' },
  { id: '2', title: 'Security Setup', category: 'Installation' },
  { id: '3', title: 'Data Center', category: 'Core' },
  { id: '4', title: 'Network Wiring', category: 'Infrastructure' },
];

export const Gallery: React.FC = () => {
  const [images, setImages] = useState<GalleryItem[]>([]);

  useEffect(() => {
    const loadGallery = async () => {
      try {
        const response = await fetch('/api/gallery');
        if (!response.ok) throw new Error('Failed to fetch gallery');
        const fetchedImages = await response.json();
        setImages(fetchedImages.length > 0 ? fetchedImages : defaultGalleryImages);
      } catch (error) {
        console.error("Error fetching gallery:", error);
        setImages(defaultGalleryImages);
      }
    };

    loadGallery();
  }, []);

  return (
    <section id="gallery" className="py-24 bg-white/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-extrabold text-slate-900 uppercase tracking-tight">Our Gallery</h2>
          <div className="w-20 h-1 bg-material-blue mx-auto rounded-full"></div>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            Visual highlights of our successful implementations and high-scale infrastructure projects across Bangladesh.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="group relative aspect-square overflow-hidden rounded-2xl bg-slate-100 cursor-pointer shadow-sm hover:shadow-xl transition-all border border-white/50"
            >
              {image.imageUrl ? (
                <img src={image.imageUrl} alt={image.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              ) : (
                <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 font-bold uppercase tracking-widest text-[10px] group-hover:scale-110 transition-transform">
                  {image.title}
                </div>
              )}
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                <span className="text-material-blue-light text-[10px] font-bold uppercase tracking-widest mb-1">{image.category}</span>
                <h4 className="text-white font-bold text-lg">{image.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
