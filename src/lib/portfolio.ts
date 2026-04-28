export type UserLevel = "SILVER" | "PREMIUM" | "PLATINUM";

export type PortfolioAsset = {
  id: string;
  name: string;
  category: string;
  value: number;
};

export type SwapRecord = {
  id: string;
  from: string;
  to: string;
  amount: number;
  status: "completed" | "pending";
  date: string;
};

export type PortfolioProfile = {
  level: UserLevel;
  balance: number;
  assets: PortfolioAsset[];
  totalInvestment: number;
  swapHistory: SwapRecord[];
};

const starterAssets: PortfolioAsset[] = [
  {
    id: "GDP-ASSET-001",
    name: "South Sea Pearl Reserve",
    category: "Digital Twin",
    value: 26000,
  },
];

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function resolveUserLevel(user: any, totalInvestment: number): UserLevel {
  if (user?.username === "Admin" || user?.level === "PLATINUM" || totalInvestment >= 75000) {
    return "PLATINUM";
  }

  if (user?.level === "PREMIUM" || totalInvestment >= 25000) {
    return "PREMIUM";
  }

  return "SILVER";
}

export function normalizePortfolio(user: any): PortfolioProfile {
  const isApproved = user?.status === "approved";
  const fallbackAssets = isApproved ? starterAssets : [];
  const assets = Array.isArray(user?.assets) ? user.assets : fallbackAssets;
  const totalInvestment = Number(user?.totalInvestment ?? assets.reduce((sum: number, asset: PortfolioAsset) => sum + asset.value, 0));
  const balance = Number(user?.balance ?? (isApproved ? 12500 : 0));
  const swapHistory = Array.isArray(user?.swapHistory) ? user.swapHistory : [];

  return {
    level: resolveUserLevel(user, totalInvestment),
    balance,
    assets,
    totalInvestment,
    swapHistory,
  };
}

export function getLevelLimit(level: UserLevel) {
  if (level === "PLATINUM") return 100000;
  if (level === "PREMIUM") return 50000;
  return 10000;
}

export function getLevelDescription(level: UserLevel) {
  if (level === "PLATINUM") return "Priority investor access with maximum swap capacity.";
  if (level === "PREMIUM") return "Expanded access for verified portfolio growth.";
  return "Verified entry level with starter swap access.";
}
