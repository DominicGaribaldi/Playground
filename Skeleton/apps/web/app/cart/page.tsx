import Link from "next/link";
import { useCart } from "../../src/features/cart/hooks/useCart";

export default function CartPage() {
  const { data, isLoading } = useCart();

  if (isLoading) return <p>Loading...</p>;
  if (!data) return <p>No cart found.</p>;

  return (
    <main>
      <header>
        <h1>Your Cart</h1>
        <nav>
          <Link href="/">Home</Link> | <Link href="/search">Search</Link>
        </nav>
      </header>
      <ul>
        {data.items.map((item) => (
          <li key={item.id}>
            {item.asset.title} — qty {item.quantity} — {item.asset.price} {item.asset.currency}
          </li>
        ))}
      </ul>
      <p>Subtotal: {data.subtotal} {data.currency}</p>
      <button type="button">Checkout</button>
    </main>
  );
}
