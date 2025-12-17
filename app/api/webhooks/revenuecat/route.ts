import { NextRequest, NextResponse } from "next/server";
import { SubscriptionService } from "@/lib/subscription";
import { SubscriptionPlan, SubscriptionStatus } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { event } = body;

    if (!event) {
      return NextResponse.json(
        { error: "No event data provided" },
        { status: 400 }
      );
    }

    const { type, app_user_id, product_id, expiration_at_ms, is_trial_conversion } = event;

    if (!app_user_id) {
      return NextResponse.json(
        { error: "No app_user_id provided" },
        { status: 400 }
      );
    }

    console.log(`RevenueCat webhook: ${type} for user ${app_user_id}`);

    switch (type) {
      case "INITIAL_PURCHASE":
      case "RENEWAL":
      case "PRODUCT_CHANGE":
        await handleSubscriptionActivation(
          app_user_id,
          product_id,
          expiration_at_ms,
          is_trial_conversion
        );
        break;

      case "CANCELLATION":
        await handleSubscriptionCancellation(app_user_id);
        break;

      case "EXPIRATION":
        await handleSubscriptionExpiration(app_user_id);
        break;

      case "BILLING_ISSUE":
        await handleBillingIssue(app_user_id);
        break;

      case "SUBSCRIBER_ALIAS":
        // Handle user ID changes if needed
        console.log("Subscriber alias event received");
        break;

      default:
        console.log(`Unhandled webhook event type: ${type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("RevenueCat webhook error:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

async function handleSubscriptionActivation(
  userId: string,
  productId: string,
  expirationMs: number,
  isTrialConversion: boolean
) {
  const plan = getSubscriptionPlan(productId);
  const currentPeriodEnd = new Date(expirationMs);

  await SubscriptionService.createOrUpdateSubscription(
    userId,
    productId,
    plan,
    SubscriptionStatus.ACTIVE,
    currentPeriodEnd
  );

  console.log(`Subscription activated for user ${userId}: ${plan}`);
}

async function handleSubscriptionCancellation(userId: string) {
  await SubscriptionService.cancelSubscription(userId);
  console.log(`Subscription cancelled for user ${userId}`);
}

async function handleSubscriptionExpiration(userId: string) {
  await SubscriptionService.createOrUpdateSubscription(
    userId,
    "",
    SubscriptionPlan.FREE,
    SubscriptionStatus.EXPIRED
  );

  console.log(`Subscription expired for user ${userId}`);
}

async function handleBillingIssue(userId: string) {
  await SubscriptionService.createOrUpdateSubscription(
    userId,
    "",
    SubscriptionPlan.FREE,
    SubscriptionStatus.PAST_DUE
  );

  console.log(`Billing issue for user ${userId}`);
}

function getSubscriptionPlan(productId: string): SubscriptionPlan {
  // Map RevenueCat product IDs to our subscription plans
  const productMapping: Record<string, SubscriptionPlan> = {
    "monthly": SubscriptionPlan.PRO,
    "yearly": SubscriptionPlan.PRO,
    "lifetime": SubscriptionPlan.PRO,
    "guuday_pro_monthly": SubscriptionPlan.PRO,
    "guuday_pro_yearly": SubscriptionPlan.PRO,
  };

  return productMapping[productId] || SubscriptionPlan.FREE;
}
