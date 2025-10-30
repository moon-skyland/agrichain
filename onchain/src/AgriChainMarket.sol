// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract AgriChainMarket {
    struct Asset {
        uint256 id;
        address owner;
        string metadataCid;
        bool forSale;
        uint256 minPrice;
    }

    uint256 public assetCount;
    mapping(uint256 => Asset) public assets;

    event AssetRegistered(uint256 indexed id, address indexed owner, string metadataCid);
    event AssetListed(uint256 indexed id, uint256 minPrice);
    event AssetBought(uint256 indexed id, address indexed oldOwner, address indexed newOwner, uint256 price);

    function registerAsset(string calldata metadataCid) external {
        assetCount++;
        assets[assetCount] = Asset({
            id: assetCount,
            owner: msg.sender,
            metadataCid: metadataCid,
            forSale: false,
            minPrice: 0
        });
        emit AssetRegistered(assetCount, msg.sender, metadataCid);
    }

    function listAsset(uint256 assetId, uint256 minPrice) external {
        Asset storage a = assets[assetId];
        require(a.owner == msg.sender, "not owner");
        a.forSale = true;
        a.minPrice = minPrice;
        emit AssetListed(assetId, minPrice);
    }

    function buyAsset(uint256 assetId) external payable {
        Asset storage a = assets[assetId];
        require(a.forSale, "not for sale");
        require(msg.value >= a.minPrice, "price too low");
        address prevOwner = a.owner;
        a.owner = msg.sender;
        a.forSale = false;
        a.minPrice = 0;
        (bool ok, ) = payable(prevOwner).call{value: msg.value}("");
        require(ok, "payment failed");
        emit AssetBought(assetId, prevOwner, msg.sender, msg.value);
    }

    function getAsset(uint256 assetId) external view returns (Asset memory) {
        return assets[assetId];
    }
}