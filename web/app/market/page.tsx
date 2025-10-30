"use client";

import { useEffect, useState } from "react";
import { publicClient, CONTRACT_ADDRESS, CONTRACT_ABI } from "@/lib/contract";

type Asset = {
  id: bigint;
  owner: string;
  metadataCid: string;
  forSale: boolean;
  minPrice: bigint;
};

export default function MarketPage() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        // 1) get count
        const count = (await publicClient.readContract({
          address: CONTRACT_ADDRESS,
          abi: CONTRACT_ABI,
          functionName: "assetCount",
        })) as bigint;

        console.log("🟣 assetCount =", count.toString());

        const tmp: Asset[] = [];

        for (let i = 1n; i <= count; i++) {
          const raw = (await publicClient.readContract({
            address: CONTRACT_ADDRESS,
            abi: CONTRACT_ABI,
            functionName: "getAsset",
            args: [i],
          })) as any;

          console.log("🟣 raw asset", i.toString(), raw);

          // raw might be undefined or shorter than we expect — skip safely
          if (!raw || !Array.isArray(raw)) continue;
          // sometimes viem returns object with 0,1,2,3,4 — still safe
          const id = raw[0];
          const owner = raw[1];
          const metadataCid = raw[2];
          const forSale = raw[3];
          const minPrice = raw[4];

          if (id === undefined) continue;

          tmp.push({
            id,
            owner: owner ?? "",
            metadataCid: metadataCid ?? "",
            forSale: Boolean(forSale),
            minPrice: minPrice ?? 0n,
          });
        }

        setAssets(tmp);
      } catch (err: any) {
        console.error("❌ load error", err);
        setError(err.message ?? "failed to load");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) return <div className="p-4">Loading on-chain assets…</div>;

  if (error) {
    return (
      <div className="p-4 text-red-600">
        Error: {error} — check browser console.
      </div>
    );
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold mb-4">🌾 On-chain Farmland Market</h1>

      {assets.length === 0 ? (
        <p>No assets found.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {assets.map((a, idx) => {
            // guard every field
            const idText =
              a && a.id !== undefined ? a.id.toString() : `unknown-${idx}`;
            const priceText =
              a && a.minPrice !== undefined
                ? a.minPrice.toString()
                : "0";

            return (
              <div key={idText} className="border rounded p-4 bg-white shadow">
                <p>
                  <b>ID:</b> {idText}
                </p>
                <p>
                  <b>Owner:</b> {a?.owner || "—"}
                </p>
                <p>
                  <b>Metadata:</b> {a?.metadataCid || "(none)"}
                </p>
                <p>
                  <b>For Sale:</b> {a?.forSale ? "Yes ✅" : "No ❌"}
                </p>
                <p>
                  <b>Min Price:</b> {priceText} wei
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}