type Item = {
  id: number;
  name: string;
  description: string;
  price: number;
  imageSrc: string;
  category: string;
};

type ItemListViewModel = {
  items: Item[];
  addItem: (id: number) => void;
};

export type { Item, ItemListViewModel };
