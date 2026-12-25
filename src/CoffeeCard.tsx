import { Badge } from './Badge';
import { Button } from './Button';

type CoffeeCardProps = { name: string; notes: string; price: string; isFresh?: boolean };

export const CoffeeCard = ({ name, notes, price, isFresh = false }: CoffeeCardProps) => (
  <article className="card">
    {isFresh && <Badge>Fresh roast</Badge>}
    <h3>{name}</h3>
    <p>{notes}</p>
    <footer>
      <strong>{price}</strong>
      <Button>Add to cart</Button>
    </footer>
  </article>
);
