import { render, screen } from '@testing-library/react'
import { MainNav } from '@/components/dashboard/main-nav'

// Mock usePathname to return different paths for testing
const mockUsePathname = jest.fn()
jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  usePathname: () => mockUsePathname(),
}))

describe('MainNav', () => {
  const expectedLinks = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/dashboard/resume-ai', label: 'Resume AI' },
    { href: '/dashboard/workspace', label: 'Workspace' },
    { href: '/dashboard/business', label: 'Guuday Business' },
    { href: '/dashboard/billing', label: 'Billing' },
    { href: '/dashboard/settings', label: 'Account Settings' },
  ]

  beforeEach(() => {
    mockUsePathname.mockReturnValue('/dashboard')
  })

  it('renders all navigation links', () => {
    render(<MainNav />)
    
    expectedLinks.forEach(link => {
      const linkElement = screen.getByText(link.label)
      expect(linkElement).toBeInTheDocument()
      expect(linkElement.closest('a')).toHaveAttribute('href', link.href)
    })
  })

  it('applies active styles to current page', () => {
    mockUsePathname.mockReturnValue('/dashboard/resume-ai')
    render(<MainNav />)
    
    const activeLink = screen.getByText('Resume AI')
    const inactiveLink = screen.getByText('Dashboard')
    
    expect(activeLink).toHaveClass('text-indigo-600', 'bg-indigo-50', 'font-semibold')
    expect(inactiveLink).toHaveClass('text-gray-600')
    expect(inactiveLink).not.toHaveClass('text-indigo-600', 'bg-indigo-50', 'font-semibold')
  })

  it('applies hover styles to all links', () => {
    render(<MainNav />)
    
    expectedLinks.forEach(link => {
      const linkElement = screen.getByText(link.label)
      expect(linkElement).toHaveClass('hover:text-indigo-600', 'hover:bg-gray-50')
    })
  })

  it('has responsive layout classes', () => {
    render(<MainNav />)
    
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveClass('flex', 'flex-col', 'md:flex-row', 'md:items-center')
  })

  it('applies correct spacing classes', () => {
    render(<MainNav />)
    
    const nav = screen.getByRole('navigation')
    expect(nav).toHaveClass('space-y-2', 'md:space-y-0', 'md:space-x-6')
  })

  it('handles different active paths correctly', () => {
    const testCases = [
      { path: '/dashboard', expectedActive: 'Dashboard' },
      { path: '/dashboard/workspace', expectedActive: 'Workspace' },
      { path: '/dashboard/business', expectedActive: 'Guuday Business' },
      { path: '/dashboard/billing', expectedActive: 'Billing' },
      { path: '/dashboard/settings', expectedActive: 'Account Settings' },
    ]

    testCases.forEach(({ path, expectedActive }) => {
      mockUsePathname.mockReturnValue(path)
      const { rerender } = render(<MainNav />)
      
      const activeLink = screen.getByText(expectedActive)
      expect(activeLink).toHaveClass('text-indigo-600', 'bg-indigo-50', 'font-semibold')
      
      // Clean up for next iteration
      rerender(<div />)
    })
  })

  it('applies consistent padding and border radius to all links', () => {
    render(<MainNav />)
    
    expectedLinks.forEach(link => {
      const linkElement = screen.getByText(link.label)
      expect(linkElement).toHaveClass('px-3', 'py-2', 'rounded-md')
    })
  })

  it('has proper font weight and size classes', () => {
    render(<MainNav />)
    
    expectedLinks.forEach(link => {
      const linkElement = screen.getByText(link.label)
      expect(linkElement).toHaveClass('text-sm', 'font-medium')
    })
  })

  it('includes transition classes for smooth hover effects', () => {
    render(<MainNav />)
    
    expectedLinks.forEach(link => {
      const linkElement = screen.getByText(link.label)
      expect(linkElement).toHaveClass('transition-colors')
    })
  })
})
