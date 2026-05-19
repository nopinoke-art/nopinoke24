
import { Product, Testimonial } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Classic Coffee Bun',
    description: 'Ciri khas original Roti Noh. Lapisan kopi renyah dengan isian mentega yang meleleh.',
    price: 'Rp 15.000',
    image: 'https://wildflourtogo.com/cdn/shop/products/105-CoffeeBuns.jpg?v=1633759076'
  },
  {
    id: 2,
    name: 'Premium Cheese Cake',
    description: 'Cheesecake gaya New York yang lembut dan creamy dengan lapisan biskuit graham yang gurih.',
    price: 'Rp 28.000',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    name: 'Red Velvet Cake',
    description: 'Kue beludru merah yang kaya rasa dengan sentuhan kakao, dilapisi frosting krim keju yang mewah.',
    price: 'Rp 25.000',
    image: 'https://handletheheat.com/wp-content/uploads/2013/04/red-velvet-cake-recipe-SQUARE.jpg'
  },
  {
    id: 4,
    name: 'Salted Caramel Bun',
    description: 'Perpaduan manis dan asin yang sempurna di dalam balutan roti renyah khas kami.',
    price: 'Rp 19.000',
    image: 'https://bakerbynature.com/wp-content/uploads/2015/11/IMG_0937-4-2.jpg'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Yunie Purwiasih',
    text: 'Aroma kopinya sungguh menggugah selera. Bagian luarnya renyah sekali!',
    rating: 5,
    avatar: 'https://smkkg2.sch.id/wp-content/uploads/elementor/thumbs/yunie-reotp3kjsvdslz3iv75ylh72jtj7d8pijg4eisvwx0.webp'
  },
  {
    id: 2,
    name: 'Rosyidah',
    text: 'Roti kopi terbaik di kota ini. Tekstur lembut di dalam beneran melted!',
    rating: 5,
    avatar: 'https://smkkg2.sch.id/wp-content/uploads/elementor/thumbs/ROSYIDAH-reotp3kjsvdslz3iv75ylh72jtj7d8pijg4eisvwx0.jpg'
  },
  {
    id: 3,
    name: 'Yandri Basuki',
    text: 'Cocok banget buat temen ngopi sore. Packagingnya juga rapi dan mewah.',
    rating: 5,
    avatar: 'https://smkkg2.sch.id/wp-content/uploads/elementor/thumbs/Yandri-B-reotp3kjsvdslz3iv75ylh72jtj7d8pijg4eisvwx0.jpg'
  }
];
