import { render, screen, waitFor } from '@testing-library/react'
import { FeatureGate, ProBadge, UpgradePrompt } from '@/components/subscription/feature-gate'

// Mock the subscription service
const mockCheckFeatureAccess = jest.fn()
jest.mock('@/lib/subscription', () => ({
  SubscriptionService: jest.fn().mockImplementation(() => ({
    checkFeatureAccess: mockCheckFeatureAccess,
  })),
}))

// Mock the auth hook
const mockUseSession = jest.fn()
jest.mock('next-auth/react', () => ({
  useSession: () => mockUseSession(),
}))

describe('FeatureGate', () => {
  const mockSession = {
    user: { id: 'test-user-id', email: 'test@example.com' },
  }

  beforeEach(() => {
    jest.clearAllMocks()
    mockUseSession.mockReturnValue({ data: mockSession, status: 'authenticated' })
  })

  it('renders children when user has access', async () => {
    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: true,
      usage: { current: 2, limit: 3 },
    })

    render(
      <FeatureGate feature="resumes">
        <div>Protected Content</div>
      </FeatureGate>
    )

    await waitFor(() => {
      expect(screen.getByText('Protected Content')).toBeInTheDocument()
    })
  })

  it('renders upgrade prompt when user lacks access', async () => {
    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: false,
      reason: 'You have reached the limit of 3 resumes on the free plan.',
      usage: { current: 3, limit: 3 },
    })

    render(
      <FeatureGate feature="resumes">
        <div>Protected Content</div>
      </FeatureGate>
    )

    await waitFor(() => {
      expect(screen.getByText('Upgrade to Pro')).toBeInTheDocument()
      expect(screen.getByText('You have reached the limit of 3 resumes on the free plan.')).toBeInTheDocument()
    })

    expect(screen.queryByText('Protected Content')).not.toBeInTheDocument()
  })

  it('shows usage information when showUsage is true', async () => {
    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: true,
      usage: { current: 2, limit: 3 },
    })

    render(
      <FeatureGate feature="resumes" showUsage={true}>
        <div>Protected Content</div>
      </FeatureGate>
    )

    await waitFor(() => {
      expect(screen.getByText('2 / 3 used')).toBeInTheDocument()
    })
  })

  it('handles unlimited usage for pro users', async () => {
    mockCheckFeatureAccess.mockResolvedValue({
      hasAccess: true,
      usage: { current: 10, limit: -1 }, // -1 indicates unlimited
    })

    render(
      <FeatureGate feature="resumes" showUsage={true}>
        <div>Protected Content</div>
      </FeatureGate>
    )

    await waitFor(() => {
      expect(screen.getByText('Unlimited')).toBeInTheDocument()
    })
  })

  it('shows loading state initially', () => {
    mockCheckFeatureAccess.mockImplementation(() => new Promise(() => {})) // Never resolves

    render(
      <FeatureGate feature="resumes">
        <div>Protected Content</div>
      </FeatureGate>
    )

    expect(screen.getByText('Loading...')).toBeInTheDocument()
  })

  it('handles unauthenticated users', async () => {
    mockUseSession.mockReturnValue({ data: null, status: 'unauthenticated' })

    render(
      <FeatureGate feature="resumes">
        <div>Protected Content</div>
      </FeatureGate>
    )

    await waitFor(() => {
      expect(screen.getByText('Please sign in to access this feature.')).toBeInTheDocument()
    })
  })
})

describe('ProBadge', () => {
  it('renders pro badge with correct styling', () => {
    render(<ProBadge />)
    
    const badge = screen.getByText('PRO')
    expect(badge).toBeInTheDocument()
    expect(badge).toHaveClass('bg-gradient-to-r', 'from-purple-500', 'to-pink-500', 'text-white')
  })
})

describe('UpgradePrompt', () => {
  it('renders upgrade prompt with reason', () => {
    const reason = 'You have reached your limit'
    render(<UpgradePrompt reason={reason} />)
    
    expect(screen.getByText('Upgrade to Pro')).toBeInTheDocument()
    expect(screen.getByText(reason)).toBeInTheDocument()
    expect(screen.getByText('Upgrade Now')).toBeInTheDocument()
  })

  it('renders upgrade prompt without reason', () => {
    render(<UpgradePrompt />)
    
    expect(screen.getByText('Upgrade to Pro')).toBeInTheDocument()
    expect(screen.getByText('Unlock unlimited access to all features with Guuday Pro.')).toBeInTheDocument()
  })

  it('has correct upgrade link', () => {
    render(<UpgradePrompt />)
    
    const upgradeLink = screen.getByText('Upgrade Now')
    expect(upgradeLink.closest('a')).toHaveAttribute('href', '/dashboard/billing')
  })

  it('applies correct styling classes', () => {
    render(<UpgradePrompt />)
    
    const container = screen.getByText('Upgrade to Pro').closest('div')
    expect(container).toHaveClass('bg-gradient-to-r', 'from-purple-50', 'to-pink-50', 'border-purple-200')
  })
})
