import './PerkList.css';

interface PerkListProps {
  items: string[];
  className?: string;
}

export default function PerkList({ items, className }: PerkListProps) {
  return (
    <ul className={`perk-list ${className ?? ''}`}>
      {items.map((item) => (
        <li key={item}>
          <span className="perk-dash">— </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
