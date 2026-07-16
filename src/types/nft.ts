// NFT item
export interface NFT {
  id: string;
  tokenId: string;
  name: string;
  description?: string;
  image: string;
  animationUrl?: string;
  externalUrl?: string;
  attributes?: NFTAttribute[];
  collection: NFTCollection;
  owner: string;
  creator: string;
  mintDate: number;
  lastTransferDate?: number;
  isHalal: boolean;
  isForSale: boolean;
  price?: string;
  currency?: string;
  rarity?: number; // 0-100 percentile
}

// NFT attribute
export interface NFTAttribute {
  traitType: string;
  value: string | number;
  displayType?: 'number' | 'boost_percentage' | 'boost_number' | 'date';
  maxValue?: number;
  rarity?: number; // percentage of NFTs with this trait
}

// NFT collection
export interface NFTCollection {
  id: string;
  name: string;
  description?: string;
  image: string;
  bannerImage?: string;
  creator: string;
  address: string;
  chainId: number;
  standard: 'ERC721' | 'ERC1155';
  totalSupply?: number;
  floorPrice?: string;
  volumeTraded?: string;
  isVerified: boolean;
  isHalal: boolean;
  createdAt: number;
  items?: NFT[];
  attributes?: {
    name: string;
    values: string[];
  }[];
}

// NFT marketplace listing
export interface NFTListing {
  id: string;
  nft: NFT;
  seller: string;
  price: string;
  currency: string;
  startTime: number;
  endTime?: number;
  isAuction: boolean;
  highestBid?: string;
  highestBidder?: string;
  minBidIncrement?: string;
  bids?: NFTBid[];
  status: 'active' | 'sold' | 'cancelled' | 'expired';
}

// NFT bid
export interface NFTBid {
  id: string;
  bidder: string;
  amount: string;
  timestamp: number;
  status: 'active' | 'accepted' | 'outbid' | 'cancelled' | 'expired';
}

// NFT transaction
export interface NFTTransaction {
  id: string;
  nft: NFT;
  from: string;
  to: string;
  price?: string;
  currency?: string;
  timestamp: number;
  transactionHash: string;
  type: 'mint' | 'transfer' | 'sale' | 'auction' | 'offer' | 'burn';
}