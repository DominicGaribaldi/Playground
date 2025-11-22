import Link from "next/link";
import { type AssetSummary } from "@creative-commerce/shared";

export function AssetCard({ asset }: { asset: AssetSummary }) {
  return (
    <div className="asset-card">
      <h3>{asset.title}</h3>
      <p>
        {asset.price} {asset.currency}
      </p>
      <p>{asset.mediaType}</p>
      <Link href={`/assets/${asset.id}`}>View</Link>
    </div>
  );
}
