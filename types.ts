
export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  avatar: string;
}

export interface RecommendationResponse {
  recommendation: string;
  reason: string;
  pairing: string;
}
