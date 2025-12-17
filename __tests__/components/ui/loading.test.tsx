import { render, screen } from '@testing-library/react'
import {
  LoadingSpinner,
  LoadingState,
  PageLoading,
  Skeleton,
  CardSkeleton,
  TableSkeleton,
  AILoading,
  FileLoading,
} from '@/components/ui/loading'

describe('Loading Components', () => {
  describe('LoadingSpinner', () => {
    it('renders with default size', () => {
      render(<LoadingSpinner />)
      const spinner = screen.getByRole('img', { hidden: true })
      expect(spinner).toHaveClass('h-6 w-6')
    })

    it('renders with custom size', () => {
      render(<LoadingSpinner size="lg" />)
      const spinner = screen.getByRole('img', { hidden: true })
      expect(spinner).toHaveClass('h-8 w-8')
    })

    it('applies custom className', () => {
      render(<LoadingSpinner className="text-red-500" />)
      const spinner = screen.getByRole('img', { hidden: true })
      expect(spinner).toHaveClass('text-red-500')
    })
  })

  describe('LoadingState', () => {
    it('renders with default message', () => {
      render(<LoadingState />)
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })

    it('renders with custom message', () => {
      render(<LoadingState message="Custom loading message" />)
      expect(screen.getByText('Custom loading message')).toBeInTheDocument()
    })
  })

  describe('PageLoading', () => {
    it('renders with default content', () => {
      render(<PageLoading />)
      expect(screen.getByText('Loading')).toBeInTheDocument()
      expect(screen.getByText('Please wait while we load your content...')).toBeInTheDocument()
    })

    it('renders with custom content', () => {
      render(<PageLoading title="Custom Title" description="Custom description" />)
      expect(screen.getByText('Custom Title')).toBeInTheDocument()
      expect(screen.getByText('Custom description')).toBeInTheDocument()
    })
  })

  describe('Skeleton', () => {
    it('renders with default variant', () => {
      render(<Skeleton />)
      const skeleton = screen.getByRole('generic')
      expect(skeleton).toHaveClass('animate-pulse bg-gray-200 rounded-md')
    })

    it('renders with text variant', () => {
      render(<Skeleton variant="text" />)
      const skeleton = screen.getByRole('generic')
      expect(skeleton).toHaveClass('h-4 rounded')
    })

    it('renders with circular variant', () => {
      render(<Skeleton variant="circular" />)
      const skeleton = screen.getByRole('generic')
      expect(skeleton).toHaveClass('rounded-full')
    })
  })

  describe('CardSkeleton', () => {
    it('renders card skeleton structure', () => {
      render(<CardSkeleton />)
      const container = screen.getByRole('generic')
      expect(container).toHaveClass('bg-white border border-gray-200 rounded-lg p-6 space-y-4')
    })
  })

  describe('TableSkeleton', () => {
    it('renders default number of rows', () => {
      render(<TableSkeleton />)
      const rows = screen.getAllByRole('generic').filter(el => 
        el.className.includes('flex items-center space-x-4')
      )
      expect(rows).toHaveLength(5)
    })

    it('renders custom number of rows', () => {
      render(<TableSkeleton rows={3} />)
      const rows = screen.getAllByRole('generic').filter(el => 
        el.className.includes('flex items-center space-x-4')
      )
      expect(rows).toHaveLength(3)
    })
  })

  describe('AILoading', () => {
    it('renders with default message', () => {
      render(<AILoading />)
      expect(screen.getByText('AI is thinking...')).toBeInTheDocument()
      expect(screen.getByText('Generating content with AI...')).toBeInTheDocument()
    })

    it('renders with custom message and feature', () => {
      render(<AILoading message="Custom AI message" feature="resume" />)
      expect(screen.getByText('Custom AI message')).toBeInTheDocument()
      expect(screen.getByText('Generating resume with AI...')).toBeInTheDocument()
    })
  })

  describe('FileLoading', () => {
    it('renders with default content', () => {
      render(<FileLoading />)
      expect(screen.getByText('Processing file...')).toBeInTheDocument()
    })

    it('renders with custom fileName and action', () => {
      render(<FileLoading fileName="document.pdf" action="uploading" />)
      expect(screen.getByText('Uploading document.pdf...')).toBeInTheDocument()
    })
  })
})
