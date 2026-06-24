import { useState } from "react";
import type { Item, ItemListViewModel } from "./ItemListModel";

const items = [
  {
    id: 1,
    name: "Espresso",
    description: "Strong and bold single shot espresso",
    price: 2.5,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Coffee",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Creamy cappuccino with steamed milk and foam",
    price: 4.0,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Coffee",
  },
  {
    id: 3,
    name: "Latte",
    description: "Smooth latte with velvety milk",
    price: 4.5,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Coffee",
  },
  {
    id: 4,
    name: "Iced Coffee",
    description: "Refreshing cold brew iced coffee",
    price: 3.75,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Cold Drinks",
  },
  {
    id: 5,
    name: "Matcha Latte",
    description: "Green tea matcha with steamed milk",
    price: 5.0,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Tea",
  },
  {
    id: 6,
    name: "Croissant",
    description: "Buttery and flaky croissant",
    price: 3.5,
    imageSrc:
      "https://static.vecteezy.com/system/resources/thumbnails/041/643/200/small/ai-generated-a-cup-of-coffee-and-a-piece-of-coffee-bean-perfect-for-food-and-beverage-related-designs-or-promoting-cozy-moments-png.png",
    category: "Pastry",
  },
];

export default function useItemListViewModel(): ItemListViewModel {
  const [itemList, setItemList] = useState<Item[]>(items);

  const addItem = (id: number) => {
    alert(`Add item with ID: ${id}`);
  };

  return {
    items: itemList,
    addItem: addItem,
  };
}
