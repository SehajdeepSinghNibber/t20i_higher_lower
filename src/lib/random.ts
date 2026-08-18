import { GameItem } from "../types/game";

export const getRandomItem = (items: GameItem[], currentItem?: GameItem): GameItem => {
  if (items.length === 0) {
    throw new Error("Game items pool is empty.");
  }
  if (items.length === 1) {
    return items[0];
  }
  
  // Filter out the current item by ID to prevent consecutive duplicates
  const filtered = currentItem
    ? items.filter((item) => item.id !== currentItem.id)
    : items;
    
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
};
