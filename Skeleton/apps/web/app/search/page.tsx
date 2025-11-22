import Link from "next/link";
import { useState } from "react";
import { AssetList } from "../../src/features/catalog/components/AssetList";
import { useAssets } from "../../src/features/catalog/hooks/useAssets";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { data, isLoading } = useAssets({ query });

  return (
    <main>
      <header>
        <h1>Search Assets</h1>
        <nav>
          <Link href="/">Home</Link> | <Link href="/cart">Cart</Link>
        </nav>
      </header>
      <input
        type="search"
        placeholder="Search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {isLoading && <p>Loading...</p>}
      {data && <AssetList assets={data.data} />}
    </main>
  );
}
