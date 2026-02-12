import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoGalleryProps {
  onComplete: () => void;
}

const photos = [
  {
    url: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'The moment I first saw you, my world changed forever',
  },
  {
    url: 'https://images.pexels.com/photos/1024994/pexels-photo-1024994.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Every smile of yours lights up my darkest days',
  },
  {
    url: 'https://images.pexels.com/photos/2072179/pexels-photo-2072179.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Together, we create the most beautiful memories',
  },
  {
    url: 'https://images.pexels.com/photos/1024992/pexels-photo-1024992.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'You are my today and all of my tomorrows',
  },
];

function PhotoGallery({ onComplete }: PhotoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < photos.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const isLastPhoto = currentIndex === photos.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative">
          <img
            src={photos[currentIndex].url}
            alt={`Memory ${currentIndex + 1}`}
            className="w-full h-[500px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
            <p className="text-white text-2xl font-semibold p-8 text-center w-full">
              {photos[currentIndex].caption}
            </p>
          </div>

          {currentIndex > 0 && (
            <button
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              <ChevronLeft className="w-6 h-6 text-gray-800" />
            </button>
          )}

          {!isLastPhoto && (
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              <ChevronRight className="w-6 h-6 text-gray-800" />
            </button>
          )}
        </div>

        <div className="p-8 text-center">
          <div className="flex justify-center gap-2 mb-6">
            {photos.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'w-8 bg-rose-500' : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {isLastPhoto && (
            <button
              onClick={onComplete}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xl px-12 py-4 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200"
            >
              Next 💌
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default PhotoGallery;
