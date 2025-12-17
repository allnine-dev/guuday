import { NextRequest } from 'next/server'
import { POST } from '@/app/api/ai/resume/generate/route'

// Mock the auth function
const mockAuth = jest.fn()
jest.mock('@/lib/auth', () => ({
  auth: () => mockAuth(),
}))

// Mock the subscription service
const mockCheckFeatureAccess = jest.fn()
jest.mock('@/lib/subscription', () => ({
  SubscriptionService: jest.fn().mockImplementation(() => ({
    checkFeatureAccess: mockCheckFeatureAccess,
  })),
}))

// Mock the AI service
const mockGenerateResume = jest.fn()
jest.mock('@/lib/ai', () => ({
  generateResume: mockGenerateResume,
}))

// Mock Prisma
const mockPrismaCreate = jest.fn()
jest.mock('@/lib/db', () => ({
  prisma: {
    resume: {
      create: mockPrismaCreate,
    },
  },
}))

describe('/api/ai/resume/generate', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('generates resume successfully for authenticated user with access', async () => {
    // Mock authenticated user
    mockAuth.mockResolvedValue({
      user: { id: 'user-123', email: 'test@example.com' },
    })

    // Mock feature access granted
    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: true,
    })

    // Mock AI generation
    mockGenerateResume.mockResolvedValue({
      title: 'Software Engineer Resume',
      content: {
        personalInfo: { name: 'John Doe', email: 'john@example.com' },
        experience: [],
        education: [],
        skills: [],
      },
    })

    // Mock database creation
    mockPrismaCreate.mockResolvedValue({
      id: 'resume-123',
      title: 'Software Engineer Resume',
      content: {},
      userId: 'user-123',
    })

    const request = new NextRequest('http://localhost:3000/api/ai/resume/generate', {
      method: 'POST',
      body: JSON.stringify({
        jobDescription: 'Software Engineer position',
        personalInfo: { name: 'John Doe', email: 'john@example.com' },
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.success).toBe(true)
    expect(data.resume).toBeDefined()
    expect(mockGenerateResume).toHaveBeenCalledWith(
      'Software Engineer position',
      { name: 'John Doe', email: 'john@example.com' }
    )
  })

  it('returns 401 for unauthenticated user', async () => {
    mockAuth.mockResolvedValue(null)

    const request = new NextRequest('http://localhost:3000/api/ai/resume/generate', {
      method: 'POST',
      body: JSON.stringify({
        jobDescription: 'Software Engineer position',
        personalInfo: { name: 'John Doe', email: 'john@example.com' },
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(401)
    expect(data.error).toBe('Unauthorized')
  })

  it('returns 403 when user lacks feature access', async () => {
    mockAuth.mockResolvedValue({
      user: { id: 'user-123', email: 'test@example.com' },
    })

    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: false,
      reason: 'You have reached the limit of 3 resumes on the free plan.',
    })

    const request = new NextRequest('http://localhost:3000/api/ai/resume/generate', {
      method: 'POST',
      body: JSON.stringify({
        jobDescription: 'Software Engineer position',
        personalInfo: { name: 'John Doe', email: 'john@example.com' },
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(403)
    expect(data.error).toBe('You have reached the limit of 3 resumes on the free plan.')
  })

  it('returns 400 for invalid request body', async () => {
    mockAuth.mockResolvedValue({
      user: { id: 'user-123', email: 'test@example.com' },
    })

    const request = new NextRequest('http://localhost:3000/api/ai/resume/generate', {
      method: 'POST',
      body: JSON.stringify({
        // Missing required fields
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(400)
    expect(data.error).toBe('Invalid request body')
  })

  it('handles AI generation errors gracefully', async () => {
    mockAuth.mockResolvedValue({
      user: { id: 'user-123', email: 'test@example.com' },
    })

    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: true,
    })

    mockGenerateResume.mockRejectedValue(new Error('AI service unavailable'))

    const request = new NextRequest('http://localhost:3000/api/ai/resume/generate', {
      method: 'POST',
      body: JSON.stringify({
        jobDescription: 'Software Engineer position',
        personalInfo: { name: 'John Doe', email: 'john@example.com' },
      }),
    })

    const response = await POST(request)
    const data = await response.json()

    expect(response.status).toBe(500)
    expect(data.error).toBe('Failed to generate resume')
  })
})
