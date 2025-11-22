import Link from "next/link";
import { notFound } from "next/navigation";
import { createApiClient } from "@creative-commerce/shared/src/api/client";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";

export default async function AssetDetailPage({ params }: { params: { id: string } }) {
  const client = createApiClient({ baseUrl: apiBase });
  try {
    const asset = await client.getAsset(params.id);
    return (
      <main>
        <header>
          <h1>{asset.title}</h1>
          <nav>
            <Link href="/">Home</Link> | <Link href="/cart">Cart</Link>
          </nav>
        </header>
        <p>{asset.description}</p>
        <p>
          {asset.price} {asset.currency}
        </p>
        <p>Media: {asset.mediaType}</p>
        <p>Creator: {asset.creator.name}</p>
        <a href={asset.previewUrl}>Preview</a>
      </main>
    );
  } catch (e) {
    return notFound();
  }
}
