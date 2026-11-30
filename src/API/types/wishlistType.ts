export interface WishlistProduct {
  _id: string;
  id: string;
  title: string;
  price: number;
  imageCover: string;
  images: string[];
  description: string;
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;

  brand: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };

  category: {
    _id: string;
    name: string;
    slug: string;
    image: string;
  };
}

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[];
}