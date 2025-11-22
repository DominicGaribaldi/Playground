import { type Asset } from "@creative-commerce/shared";
import { AssetCard } from "./AssetCard";

export function AssetList({ assets }: { assets: Asset[] }) {
  return (
    <div className="asset-list">
      {assets.map((asset) => (
        <AssetCard key={asset.id} asset={asset} />
      ))}
    </div>
  );
}
