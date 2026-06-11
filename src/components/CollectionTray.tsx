import type { Card } from "../data";

export default function CollectionTray({ cards }: { cards: Card[] }) {
  return (
    <div className="flex gap-3 mt-10">
      {cards.map((card) => (
        <img src={card.image} className="h-52 rounded-2xl" />
      ))}
    </div>
  );
}
