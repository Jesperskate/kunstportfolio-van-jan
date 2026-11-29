
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface Artwork {
  id: number;
  title: string;
  category: string;
  image: string;
  images?: string[];
  description?: string;
  year?: string;
  dimensions?: string;
  material?: string;
  isNew?: boolean;
  isSold?: boolean;
  price?: string;
  galleryUrl?: string;
}

interface ArtworkGridProps {
  artworks: Artwork[];
}

const ArtworkGrid: React.FC<ArtworkGridProps> = ({ artworks }) => {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [modalImage, setModalImage] = useState<string>('');

  const openModal = (artwork: Artwork) => {
    setSelectedArtwork(artwork);
    setModalImage(artwork.image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedArtwork(null);
    document.body.style.overflow = 'auto';
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <>
      <motion.div 
        className="artwork-grid"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {artworks.map((artwork) => (
          <motion.div
            key={artwork.id}
            className="artwork-item rounded-md shadow-md overflow-hidden bg-white relative"
            onClick={() => openModal(artwork)}
            variants={item}
            whileHover={{ y: -5 }}
          >
            {artwork.isNew && (
              <span className="absolute top-3 left-3 z-10 bg-bronze text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-md">
                Nieuw
              </span>
            )}
            {artwork.isSold && (
              <span className="absolute top-3 right-3 z-10 bg-bronze-dark text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-md">
                Verkocht
              </span>
            )}
            <img 
              src={artwork.image} 
              alt={artwork.title} 
              className="artwork-image"
              loading="lazy"
            />
            <div className="artwork-overlay">
              <h3 className="text-lg font-serif font-medium">{artwork.title}</h3>
              {artwork.year && <p className="text-sm text-white/80 mt-1">{artwork.year}</p>}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Modal */}
      <div 
        className={`image-modal ${selectedArtwork ? 'open' : ''}`}
        onClick={closeModal}
      >
        {selectedArtwork && (
          <div 
            className="bg-white p-6 rounded-lg max-w-4xl w-full mx-4 overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-1/2">
                <img 
                  src={modalImage} 
                  alt={selectedArtwork.title} 
                  className="w-full h-auto rounded-md"
                />
                {selectedArtwork.images && selectedArtwork.images.length > 1 && (
                  <div className="flex gap-2 mt-3">
                    {selectedArtwork.images.map((img, index) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setModalImage(img)}
                        className={`w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${
                          modalImage === img
                            ? 'border-bronze'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${selectedArtwork.title} — beeld ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="md:w-1/2 space-y-4">
                <h2 className="text-2xl font-serif font-semibold text-bronze-dark">{selectedArtwork.title}</h2>
                
                {selectedArtwork.isSold && (
                  <span className="inline-block bg-bronze-dark text-white text-xs font-semibold px-3 py-1 rounded-full mt-2">
                    Verkocht
                  </span>
                )}
                
                {selectedArtwork.year && (
                  <p className="text-gray-500 mt-2">{selectedArtwork.year}</p>
                )}
                
                {selectedArtwork.description && (
                  <div className="mt-4">
                    <p className="text-gray-700 leading-relaxed">{selectedArtwork.description}</p>
                  </div>
                )}
                
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  {selectedArtwork.material && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Materiaal:</span> {selectedArtwork.material}
                    </p>
                  )}
                  
                  {selectedArtwork.dimensions && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Afmetingen:</span> {selectedArtwork.dimensions}
                    </p>
                  )}

                  {(selectedArtwork as any).price && (
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Prijs:</span> {(selectedArtwork as any).price}
                    </p>
                  )}
                  
                  <p className="text-sm text-gray-600">
                    <span className="font-medium">Categorie:</span> {selectedArtwork.category}
                  </p>
                </div>
                
                {(selectedArtwork as any).galleryUrl && (
                  <a 
                    href={(selectedArtwork as any).galleryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-block bg-bronze text-white px-5 py-2 rounded-full hover:bg-bronze-dark transition-colors mr-3"
                  >
                    Bekijk in Galerie
                  </a>
                )}
                <button 
                  className="mt-8 bg-bronze text-white px-5 py-2 rounded-full hover:bg-bronze-dark transition-colors"
                  onClick={closeModal}
                >
                  Sluiten
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default ArtworkGrid;
