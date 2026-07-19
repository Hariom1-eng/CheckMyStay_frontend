import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function ReviewGallery({ images, hotelName }) {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_12px_30px_rgba(15,23,42,0.05)]">
        <img
          src={images[0]}
          alt={hotelName}
          className="h-60 w-full cursor-pointer object-cover transition duration-300 hover:scale-[1.02]"
          onClick={() => setSelectedImage(images[0])}
        />
      </div>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {images.slice(1, 6).map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedImage(image)}
            className="overflow-hidden rounded-[16px] border border-slate-200 bg-white shadow-sm transition hover:border-blue-200"
          >
            <img src={image} alt={`${hotelName} gallery ${index + 1}`} className="h-16 w-full object-cover" />
          </button>
        ))}
      </div>

      {selectedImage ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 px-4 py-8 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-[0_24px_80px_rgba(15,23,42,0.24)]">
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-slate-950/70 p-2 text-white transition hover:bg-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={selectedImage} alt="Selected gallery view" className="max-h-[80vh] w-full object-contain" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
