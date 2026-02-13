import { useState, useEffect } from 'react';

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
  const [hasViewedAll, setHasViewedAll] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        const next = (prev + 1) % photos.length;
        if (next === 0 && prev === photos.length - 1) {
          setHasViewedAll(true);
        }
        return next;
      });
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const showNextButton = hasViewedAll || currentIndex === photos.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative">
          <img
            src={photos[currentIndex].url}
            alt={`Memory ${currentIndex + 1}`}
            className="w-full h-[500px] object-cover transition-opacity duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
            <p className="text-white text-2xl font-semibold p-8 text-center w-full animate-fade-in">
              {photos[currentIndex].caption}
            </p>
          </div>
        </div>

        <div className="p-8 text-center">
          <div className="flex justify-center gap-2 mb-6">
            {photos.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-rose-500' : 'w-2 bg-gray-300'
                  }`}
              />
            ))}
          </div>

          {showNextButton && (
            <button
              onClick={onComplete}
              className="bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xl px-12 py-4 rounded-full shadow-lg transform hover:scale-110 transition-all duration-200 animate-bounce"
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
