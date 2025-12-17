import { createContext } from "react";
import { CustomerInfo } from "@revenuecat/purchases-js";

export type RevenueCatContextType = {
  customerInfo: CustomerInfo | null;
  isPro: boolean;
  refreshCustomerInfo: () => Promise<void>;
};

export const RevenueCatContext = createContext<RevenueCatContextType | undefined>(
  undefined
);
