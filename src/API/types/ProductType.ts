
export type ProductCategory = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

export type ProductBrand = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

export type ProductSubcategory = {
  _id: string;
  name: string;
  slug: string;
  category: string;
};

export type ProductType = {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount?: number;
  sold: number;
  images: string[];
  imageCover: string;
  availableColors: string[];
  ratingsAverage: number;
  ratingsQuantity: number;
  category: ProductCategory;
  brand: ProductBrand;
  subcategory: ProductSubcategory[];
  createdAt: string;
  updatedAt: string;
};

export type ProductsResponse = {
  results: number;
  metadata: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: ProductType[];
};
