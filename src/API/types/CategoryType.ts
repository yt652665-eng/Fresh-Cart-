export type CategoryType = {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type SpecificCategoryResponse = {
  data: CategoryType;
};