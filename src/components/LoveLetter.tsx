import { Heart } from 'lucide-react';

function LoveLetter() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-red-100 flex items-center justify-center p-4">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-200 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-50"></div>

        <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <Heart className="w-16 h-16 text-rose-500 fill-rose-500" />
          </div>

          <h1 className="text-4xl font-bold text-center text-rose-600 mb-8">
            My Dearest Valentine
          </h1>

          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              As I sit here thinking about you, my heart fills with warmth and joy.
              Words seem inadequate to express the depth of my feelings, but I want
              to try anyway.
            </p>

            <p>
              From the moment you came into my life, everything changed. You bring
              light to my darkest days, laughter to my quietest moments, and love
              to every corner of my heart.
            </p>

            <p>
              Every day with you is a gift I cherish. Your smile is the sunshine
              that brightens my world, your laughter is the music that fills my
              soul, and your love is the anchor that keeps me grounded.
            </p>

            <p>
              I want you to know that you are appreciated, you are cherished, and
              you are loved more than words could ever convey. Thank you for being
              you, for being mine, and for making life so incredibly beautiful.
            </p>

            <p className="font-semibold text-xl text-rose-600">
              You are my forever Valentine, today and always.
            </p>

            <p className="text-right italic mt-8">
              With all my love,
              <br />
              Your Forever Admirer 💕
            </p>
          </div>

          <div className="mt-12 flex justify-center">
            <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white px-8 py-3 rounded-full font-semibold">
              Happy Valentine's Day! 💖
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoveLetter;
