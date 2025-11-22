import Link from "next/link";
import { AssetList } from "../src/features/catalog/components/AssetList";
import { useAssets } from "../src/features/catalog/hooks/useAssets";

export default function HomePage() {
  const { data, isLoading } = useAssets();

  return (
    <main>
      <header>
        <h1>Creative Assets</h1>
        <p>Featured assets from our creators.</p>
        <nav>
          <Link href="/search">Search</Link> | <Link href="/cart">Cart</Link>
        </nav>
      </header>
      {isLoading && <p>Loading...</p>}
      {data && <AssetList assets={data.data} />}
    </main>
  );
}
