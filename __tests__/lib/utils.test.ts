import {
  cn,
  formatFileSize,
  formatDate,
  formatDateTime,
  truncateText,
  debounce,
  copyToClipboard,
  downloadFile,
} from '@/lib/utils'

describe('Utility Functions', () => {
  describe('cn', () => {
    it('merges class names correctly', () => {
      expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500')
    })

    it('handles conditional classes', () => {
      expect(cn('base-class', true && 'conditional-class', false && 'hidden-class'))
        .toBe('base-class conditional-class')
    })

    it('handles Tailwind conflicts', () => {
      expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500')
    })
  })

  describe('formatFileSize', () => {
    it('formats bytes correctly', () => {
      expect(formatFileSize(0)).toBe('0 Bytes')
      expect(formatFileSize(500)).toBe('500 Bytes')
    })

    it('formats KB correctly', () => {
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1536)).toBe('1.5 KB')
    })

    it('formats MB correctly', () => {
      expect(formatFileSize(1048576)).toBe('1 MB')
      expect(formatFileSize(1572864)).toBe('1.5 MB')
    })

    it('formats GB correctly', () => {
      expect(formatFileSize(1073741824)).toBe('1 GB')
    })
  })

  describe('formatDate', () => {
    it('formats Date object correctly', () => {
      const date = new Date('2023-12-25')
      const formatted = formatDate(date)
      expect(formatted).toMatch(/Dec 25, 2023/)
    })

    it('formats date string correctly', () => {
      const formatted = formatDate('2023-12-25')
      expect(formatted).toMatch(/Dec 25, 2023/)
    })
  })

  describe('formatDateTime', () => {
    it('formats Date object with time correctly', () => {
      const date = new Date('2023-12-25T15:30:00')
      const formatted = formatDateTime(date)
      expect(formatted).toMatch(/Dec 25, 2023/)
      expect(formatted).toMatch(/3:30 PM|15:30/)
    })
  })

  describe('truncateText', () => {
    it('returns original text if shorter than maxLength', () => {
      expect(truncateText('short', 10)).toBe('short')
    })

    it('truncates text if longer than maxLength', () => {
      expect(truncateText('this is a long text', 10)).toBe('this is a ...')
    })

    it('handles exact length', () => {
      expect(truncateText('exactly10c', 10)).toBe('exactly10c')
    })
  })

  describe('debounce', () => {
    jest.useFakeTimers()

    it('delays function execution', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 100)

      debouncedFn()
      expect(mockFn).not.toHaveBeenCalled()

      jest.advanceTimersByTime(100)
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    it('cancels previous calls', () => {
      const mockFn = jest.fn()
      const debouncedFn = debounce(mockFn, 100)

      debouncedFn()
      debouncedFn()
      debouncedFn()

      jest.advanceTimersByTime(100)
      expect(mockFn).toHaveBeenCalledTimes(1)
    })

    afterEach(() => {
      jest.clearAllTimers()
    })
  })

  describe('copyToClipboard', () => {
    it('uses modern clipboard API when available', async () => {
      const mockWriteText = jest.fn().mockResolvedValue(undefined)
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: mockWriteText },
        configurable: true,
      })

      await copyToClipboard('test text')
      expect(mockWriteText).toHaveBeenCalledWith('test text')
    })

    it('falls back to execCommand when clipboard API unavailable', async () => {
      // Mock the fallback scenario
      Object.defineProperty(navigator, 'clipboard', {
        value: undefined,
        configurable: true,
      })

      const mockExecCommand = jest.fn().mockReturnValue(true)
      document.execCommand = mockExecCommand

      const mockTextArea = {
        value: '',
        style: {},
        select: jest.fn(),
        remove: jest.fn(),
      }
      const mockCreateElement = jest.fn().mockReturnValue(mockTextArea)
      document.createElement = mockCreateElement
      document.body.prepend = jest.fn()

      await copyToClipboard('test text')
      
      expect(mockCreateElement).toHaveBeenCalledWith('textarea')
      expect(mockTextArea.value).toBe('test text')
      expect(mockExecCommand).toHaveBeenCalledWith('copy')
    })
  })

  describe('downloadFile', () => {
    it('creates download link and triggers download', () => {
      const mockLink = {
        href: '',
        download: '',
        click: jest.fn(),
      }
      const mockCreateElement = jest.fn().mockReturnValue(mockLink)
      const mockCreateObjectURL = jest.fn().mockReturnValue('blob-url')
      const mockRevokeObjectURL = jest.fn()
      const mockAppendChild = jest.fn()
      const mockRemoveChild = jest.fn()

      document.createElement = mockCreateElement
      document.body.appendChild = mockAppendChild
      document.body.removeChild = mockRemoveChild
      window.URL.createObjectURL = mockCreateObjectURL
      window.URL.revokeObjectURL = mockRevokeObjectURL

      downloadFile('file content', 'test.txt', 'text/plain')

      expect(mockCreateElement).toHaveBeenCalledWith('a')
      expect(mockLink.download).toBe('test.txt')
      expect(mockLink.click).toHaveBeenCalled()
      expect(mockRevokeObjectURL).toHaveBeenCalledWith('blob-url')
    })
  })
})
