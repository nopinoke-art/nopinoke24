
import React from 'react';

const Highlights: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl text-coffee font-bold mb-4 italic">Kesenangan Dalam Setiap Gigitan</h2>
          <div className="w-24 h-1 bg-coffee mx-auto mb-8"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Kami menghadirkan resep autentik roti kopi yang telah disempurnakan. Rahasia kelezatan kami terletak pada keseimbangan tekstur yang unik.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000" 
              alt="Crispy Crust" 
              className="rounded-2xl shadow-2xl z-10 relative"
            />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-cream rounded-full -z-0"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border-4 border-coffee/10 rounded-2xl -z-0"></div>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-xl text-coffee font-bold text-xl">01</div>
              <div>
                <h3 className="text-2xl text-coffee font-bold mb-2">  Kulit Luar Renyah Keemasan</h3>
                <p className="text-gray-600 leading-relaxed">
                  Lapisan luar beraroma kopi premium yang dipanggang hingga renyah sempurna, memberikan sensasi "crack" di setiap gigitan pertama.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-xl text-coffee font-bold text-xl">02</div>
              <div>
                <h3 className="text-2xl text-coffee font-bold mb-2">Pusat Lembut Bantal</h3>
                <p className="text-gray-600 leading-relaxed">
                  Adonan ragi alami yang difermentasi dengan sabar menghasilkan bagian dalam selembut awan yang lumer di mulut.
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-cream p-3 rounded-xl text-coffee font-bold text-xl">03</div>
              <div>
                <h3 className="text-2xl text-coffee font-bold mb-2">Hati Mentega Khas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Inti dari setiap roti adalah mentega berkualitas tinggi yang meleleh saat dipanggang, memberikan rasa gurih yang tak terlupakan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
