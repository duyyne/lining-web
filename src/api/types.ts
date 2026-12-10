export type Category = {
  id: number;
  name: string;
  parentId: number | null;
};

export type Product = {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  imageUrl: string | null;
  category: Category;
};

export type Pagination<T> = {
  items: T[];
  meta: {
    limit: number;
    page: number;
    total: number;
    totalPages: number;
  };
};
