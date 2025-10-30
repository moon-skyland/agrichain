import { createPublicClient, http } from "viem";
import { localhost } from "viem/chains";

export const CONTRACT_ADDRESS = "0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9"; // paste

export const CONTRACT_ABI = [
  {
    "type": "function",
    "name": "assetCount",
    "inputs": [],
    "outputs": [{ "name": "", "type": "uint256" }],
    "stateMutability": "view"
  },
  {
    "type": "function",
    "name": "getAsset",
    "inputs": [{ "name": "assetId", "type": "uint256" }],
    "outputs": [{
      "type": "tuple",
      "components": [
        { "name": "id", "type": "uint256" },
        { "name": "owner", "type": "address" },
        { "name": "metadataCid", "type": "string" },
        { "name": "forSale", "type": "bool" },
        { "name": "minPrice", "type": "uint256" }
      ]
    }],
    "stateMutability": "view"
  }
];

export const publicClient = createPublicClient({
  chain: localhost,
  transport: http("http://127.0.0.1:8545"),
});