"use client";

import { RevenueCatContext } from "@/lib/revenuecat";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Purchases, CustomerInfo } from "@revenuecat/purchases-js";

export function RevenueCatProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [isPro, setIsPro] = useState(false);

  // Function to refresh customer info manually
  const refreshCustomerInfo = async () => {
    try {
      const info = await Purchases.getSharedInstance().getCustomerInfo();
      setCustomerInfo(info);
    } catch (error) {
      console.error("Error refreshing customer info:", error);
    }
  };

  useEffect(() => {
    const init = async () => {
      if (
        process.env.NEXT_PUBLIC_REVENUECAT_API_KEY &&
        session?.user?.id
      ) {
        const purchases = Purchases.configure({
          apiKey: process.env.NEXT_PUBLIC_REVENUECAT_API_KEY,
          appUserId: session.user.id,
        });

        const customerInfo = await purchases.getCustomerInfo();
        setCustomerInfo(customerInfo);
      }
    };
    init();
  }, [session]);

  // Refresh customer info periodically or when the page gains focus
  useEffect(() => {
    const handleFocus = () => {
      if (session?.user?.id) {
        refreshCustomerInfo();
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [session?.user?.id, refreshCustomerInfo]);

  // Note: addCustomerInfoUpdateListener is not available in the Web SDK
  // Customer info updates need to be handled manually by calling getCustomerInfo()
  // when needed (e.g., after purchases, on page focus, etc.)

  useEffect(() => {
    if (customerInfo) {
      const isPro =
        customerInfo.entitlements.active["Guuday Premium"] !== undefined;
      setIsPro(isPro);
    }
  }, [customerInfo]);

  return (
    <RevenueCatContext.Provider value={{ customerInfo, isPro, refreshCustomerInfo }}>
      {children}
    </RevenueCatContext.Provider>
  );
}
