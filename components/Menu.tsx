
import { PRODUCTS } from '../constants';
import React from 'react';

const Menu: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-whitesmoke">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-coffee font-bold mb-4">Menu Pilihan Kami</h2>
          <p className="text-gray-500">Pilih kebahagiaanmu hari ini</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-transparent hover:border-cream">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-coffee text-white px-3 py-1 rounded-full text-sm font-medium">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-coffee mb-2">{item.name}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                  {item.description}
                </p>
                <button className="w-full py-3 border-2 border-coffee text-coffee font-bold rounded-lg hover:bg-coffee hover:text-white transition-colors">
                  Tambah Pesanan
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-coffee italic font-serif text-xl">"Dipanggang segar setiap pagi."</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;
