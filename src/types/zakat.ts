// Zakat calculation result
export interface ZakatCalculation {
  zakatDue: string;
  isEligible: boolean;
  nisabThreshold: string;
  totalAssets: string;
  zakatRate: number; // typically 2.5%
  calculationDate: number;
  dueDate?: number;
  breakdown?: ZakatBreakdown;
}

// Zakat breakdown by asset type
export interface ZakatBreakdown {
  crypto: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
  gold: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
  silver: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
  cash: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
  investments: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
  other: {
    total: string;
    zakatDue: string;
    assets: ZakatAsset[];
  };
}

// Individual asset for zakat calculation
export interface ZakatAsset {
  name: string;
  type: 'crypto' | 'gold' | 'silver' | 'cash' | 'investment' | 'other';
  value: string;
  zakatDue: string;
  isZakatEligible: boolean;
  address?: string; // for crypto assets
  quantity?: string;
  pricePerUnit?: string;
}

// Zakat payment history
export interface ZakatHistory {
  id: string;
  user: string;
  amount: string;
  token: string;
  tokenSymbol: string;
  lastPayment: number;
  totalPaid: string;
  nextDue: number;
  transactionHash?: string;
  recipient?: string;
}

// Nisab threshold information
export interface NisabThreshold {
  goldPrice: string; // per gram
  silverPrice: string; // per gram
  goldNisab: string; // in grams
  silverNisab: string; // in grams
  goldNisabValue: string; // in USD
  silverNisabValue: string; // in USD
  effectiveNisab: string; // in USD (minimum of gold/silver)
  lastUpdated: number;
}