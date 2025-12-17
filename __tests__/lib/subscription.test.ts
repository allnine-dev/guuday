import { SubscriptionService } from '@/lib/subscription'
import { prisma } from '@/lib/db'

// Mock Prisma
jest.mock('@/lib/db', () => ({
  prisma: {
    subscription: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    resume: {
      count: jest.fn(),
    },
    file: {
      count: jest.fn(),
    },
    businessPlan: {
      count: jest.fn(),
    },
    aiUsage: {
      findFirst: jest.fn(),
    },
  },
}))

describe('SubscriptionService', () => {
  const mockUserId = 'test-user-id'
  const subscriptionService = new SubscriptionService()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('getUserSubscription', () => {
    it('returns free subscription when no subscription exists', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(null)
      ;(prisma.resume.count as jest.Mock).mockResolvedValue(2)
      ;(prisma.file.count as jest.Mock).mockResolvedValue(3)
      ;(prisma.businessPlan.count as jest.Mock).mockResolvedValue(0)
      ;(prisma.aiUsage.findFirst as jest.Mock).mockResolvedValue({ requestCount: 5 })

      const result = await subscriptionService.getUserSubscription(mockUserId)

      expect(result.tier).toBe('free')
      expect(result.usage.resumes).toBe(2)
      expect(result.usage.fileUploads).toBe(3)
      expect(result.usage.aiRequests).toBe(5)
    })

    it('returns pro subscription when active subscription exists', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue({
        tier: 'pro',
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 86400000), // Tomorrow
      })

      const result = await subscriptionService.getUserSubscription(mockUserId)

      expect(result.tier).toBe('pro')
      expect(result.status).toBe('active')
    })

    it('returns free subscription when subscription is expired', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue({
        tier: 'pro',
        status: 'active',
        currentPeriodEnd: new Date(Date.now() - 86400000), // Yesterday
      })
      ;(prisma.resume.count as jest.Mock).mockResolvedValue(1)
      ;(prisma.file.count as jest.Mock).mockResolvedValue(2)
      ;(prisma.businessPlan.count as jest.Mock).mockResolvedValue(1)
      ;(prisma.aiUsage.findFirst as jest.Mock).mockResolvedValue({ requestCount: 8 })

      const result = await subscriptionService.getUserSubscription(mockUserId)

      expect(result.tier).toBe('free')
      expect(result.usage.resumes).toBe(1)
    })
  })

  describe('checkFeatureAccess', () => {
    it('allows access for pro users', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue({
        tier: 'pro',
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 86400000),
      })

      const result = await subscriptionService.checkFeatureAccess(mockUserId, 'resumes')

      expect(result.hasAccess).toBe(true)
      expect(result.reason).toBeUndefined()
    })

    it('denies access when free user exceeds limits', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(null)
      ;(prisma.resume.count as jest.Mock).mockResolvedValue(3) // At limit
      ;(prisma.file.count as jest.Mock).mockResolvedValue(2)
      ;(prisma.businessPlan.count as jest.Mock).mockResolvedValue(0)
      ;(prisma.aiUsage.findFirst as jest.Mock).mockResolvedValue({ requestCount: 5 })

      const result = await subscriptionService.checkFeatureAccess(mockUserId, 'resumes')

      expect(result.hasAccess).toBe(false)
      expect(result.reason).toBe('You have reached the limit of 3 resumes on the free plan. Upgrade to Pro for unlimited resumes.')
    })

    it('allows access when free user is under limits', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(null)
      ;(prisma.resume.count as jest.Mock).mockResolvedValue(2) // Under limit
      ;(prisma.file.count as jest.Mock).mockResolvedValue(2)
      ;(prisma.businessPlan.count as jest.Mock).mockResolvedValue(0)
      ;(prisma.aiUsage.findFirst as jest.Mock).mockResolvedValue({ requestCount: 5 })

      const result = await subscriptionService.checkFeatureAccess(mockUserId, 'resumes')

      expect(result.hasAccess).toBe(true)
      expect(result.reason).toBeUndefined()
    })

    it('handles different feature types correctly', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(null)
      ;(prisma.resume.count as jest.Mock).mockResolvedValue(1)
      ;(prisma.file.count as jest.Mock).mockResolvedValue(5) // At limit
      ;(prisma.businessPlan.count as jest.Mock).mockResolvedValue(0)
      ;(prisma.aiUsage.findFirst as jest.Mock).mockResolvedValue({ requestCount: 5 })

      const result = await subscriptionService.checkFeatureAccess(mockUserId, 'fileUploads')

      expect(result.hasAccess).toBe(false)
      expect(result.reason).toBe('You have reached the limit of 5 file uploads on the free plan. Upgrade to Pro for unlimited file uploads.')
    })
  })

  describe('createOrUpdateSubscription', () => {
    it('creates new subscription when none exists', async () => {
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(null)
      ;(prisma.subscription.create as jest.Mock).mockResolvedValue({
        id: 'new-subscription-id',
        userId: mockUserId,
        tier: 'pro',
        status: 'active',
      })

      const result = await subscriptionService.createOrUpdateSubscription(mockUserId, {
        tier: 'pro',
        status: 'active',
        revenueCatId: 'rc-customer-id',
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 86400000 * 30),
      })

      expect(prisma.subscription.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          userId: mockUserId,
          tier: 'pro',
          status: 'active',
        }),
      })
      expect(result.tier).toBe('pro')
    })

    it('updates existing subscription', async () => {
      const existingSubscription = {
        id: 'existing-subscription-id',
        userId: mockUserId,
        tier: 'free',
        status: 'active',
      }
      ;(prisma.subscription.findUnique as jest.Mock).mockResolvedValue(existingSubscription)
      ;(prisma.subscription.update as jest.Mock).mockResolvedValue({
        ...existingSubscription,
        tier: 'pro',
      })

      const result = await subscriptionService.createOrUpdateSubscription(mockUserId, {
        tier: 'pro',
        status: 'active',
        revenueCatId: 'rc-customer-id',
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 86400000 * 30),
      })

      expect(prisma.subscription.update).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        data: expect.objectContaining({
          tier: 'pro',
          status: 'active',
        }),
      })
      expect(result.tier).toBe('pro')
    })
  })

  describe('cancelSubscription', () => {
    it('updates subscription status to cancelled', async () => {
      ;(prisma.subscription.update as jest.Mock).mockResolvedValue({
        id: 'subscription-id',
        userId: mockUserId,
        tier: 'pro',
        status: 'cancelled',
      })

      const result = await subscriptionService.cancelSubscription(mockUserId)

      expect(prisma.subscription.update).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        data: { status: 'cancelled' },
      })
      expect(result.status).toBe('cancelled')
    })
  })

  describe('reactivateSubscription', () => {
    it('updates subscription status to active', async () => {
      ;(prisma.subscription.update as jest.Mock).mockResolvedValue({
        id: 'subscription-id',
        userId: mockUserId,
        tier: 'pro',
        status: 'active',
      })

      const result = await subscriptionService.reactivateSubscription(mockUserId)

      expect(prisma.subscription.update).toHaveBeenCalledWith({
        where: { userId: mockUserId },
        data: { status: 'active' },
      })
      expect(result.status).toBe('active')
    })
  })
})
