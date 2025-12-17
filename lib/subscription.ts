import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { SubscriptionPlan, SubscriptionStatus } from "@prisma/client";

export interface SubscriptionLimits {
  resumes: number;
  aiUsagePerMonth: number;
  fileUploads: number;
  businessPlans: number;
  brandVoices: number;
  marketingPlans: number;
}

export const SUBSCRIPTION_LIMITS: Record<SubscriptionPlan, SubscriptionLimits> = {
  FREE: {
    resumes: 3,
    aiUsagePerMonth: 10,
    fileUploads: 5,
    businessPlans: 1,
    brandVoices: 1,
    marketingPlans: 1,
  },
  PRO: {
    resumes: -1, // unlimited
    aiUsagePerMonth: -1, // unlimited
    fileUploads: -1, // unlimited
    businessPlans: -1, // unlimited
    brandVoices: -1, // unlimited
    marketingPlans: -1, // unlimited
  },
};

export class SubscriptionService {
  static async getUserSubscription(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        subscription: true,
        _count: {
          select: {
            resumes: true,
            files: true,
            businessPlans: true,
            aiUsage: {
              where: {
                createdAt: {
                  gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                },
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const subscription = user.subscription || {
      plan: SubscriptionPlan.FREE,
      status: SubscriptionStatus.ACTIVE,
    };

    const limits = SUBSCRIPTION_LIMITS[subscription.plan];
    const usage = {
      resumes: user._count.resumes,
      files: user._count.files,
      businessPlans: user._count.businessPlans,
      aiUsageThisMonth: user._count.aiUsage,
    };

    return {
      subscription,
      limits,
      usage,
      isPro: subscription.plan === SubscriptionPlan.PRO && subscription.status === SubscriptionStatus.ACTIVE,
    };
  }

  static async checkFeatureAccess(
    userId: string,
    feature: keyof SubscriptionLimits
  ): Promise<{
    canUse: boolean;
    limit: number;
    current: number;
    remaining: number;
  }> {
    const { limits, usage, isPro } = await this.getUserSubscription(userId);
    
    const limit = limits[feature];
    const current = this.getCurrentUsage(usage, feature);
    
    // Unlimited for Pro users
    if (isPro && limit === -1) {
      return {
        canUse: true,
        limit: -1,
        current,
        remaining: -1,
      };
    }

    const canUse = current < limit;
    const remaining = Math.max(0, limit - current);

    return {
      canUse,
      limit,
      current,
      remaining,
    };
  }

  private static getCurrentUsage(usage: any, feature: keyof SubscriptionLimits): number {
    switch (feature) {
      case 'resumes':
        return usage.resumes;
      case 'fileUploads':
        return usage.files;
      case 'businessPlans':
        return usage.businessPlans;
      case 'aiUsagePerMonth':
        return usage.aiUsageThisMonth;
      case 'brandVoices':
        // TODO: Add brand voice tracking
        return 0;
      case 'marketingPlans':
        // TODO: Add marketing plan tracking
        return 0;
      default:
        return 0;
    }
  }

  static async createOrUpdateSubscription(
    userId: string,
    revenueCatId: string,
    plan: SubscriptionPlan,
    status: SubscriptionStatus,
    currentPeriodEnd?: Date
  ) {
    return await prisma.subscription.upsert({
      where: { userId },
      update: {
        revenueCatId,
        plan,
        status,
        currentPeriodEnd,
        updatedAt: new Date(),
      },
      create: {
        userId,
        revenueCatId,
        plan,
        status,
        currentPeriodEnd,
      },
    });
  }

  static async cancelSubscription(userId: string) {
    return await prisma.subscription.update({
      where: { userId },
      data: {
        cancelAtPeriodEnd: true,
        updatedAt: new Date(),
      },
    });
  }

  static async reactivateSubscription(userId: string) {
    return await prisma.subscription.update({
      where: { userId },
      data: {
        cancelAtPeriodEnd: false,
        status: SubscriptionStatus.ACTIVE,
        updatedAt: new Date(),
      },
    });
  }
}

// Helper function for server actions and API routes
export async function requireAuth() {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Authentication required");
  }
  return session.user.id;
}

// Helper function to check feature access in server actions
export async function checkFeatureAccess(feature: keyof SubscriptionLimits) {
  const userId = await requireAuth();
  return await SubscriptionService.checkFeatureAccess(userId, feature);
}
