import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { useSession } from 'next-auth/react';
import { RevenueCatProvider } from '@/components/providers/revenuecat-provider';
import { RevenueCatContext } from '@/lib/revenuecat';

// Mock next-auth
jest.mock('next-auth/react', () => ({
  useSession: jest.fn()
}));
const mockUseSession = useSession as jest.MockedFunction<typeof useSession>;

// Mock RevenueCat purchases-js
jest.mock('@revenuecat/purchases-js', () => ({
  Purchases: {
    configure: jest.fn().mockReturnValue({
      getCustomerInfo: jest.fn().mockResolvedValue({
        entitlements: {
          active: {}
        }
      })
    }),
    getSharedInstance: jest.fn().mockReturnValue({
      getCustomerInfo: jest.fn().mockResolvedValue({
        entitlements: {
          active: {}
        }
      })
    })
  }
}));

// Test component that consumes the context
const TestConsumer = () => {
  const context = React.useContext(RevenueCatContext);
  
  if (!context) {
    return <div>No context</div>;
  }
  
  return (
    <div>
      <div data-testid="is-pro">{context.isPro ? 'Pro' : 'Free'}</div>
      <div data-testid="customer-info">{context.customerInfo ? 'Has Info' : 'No Info'}</div>
    </div>
  );
};

describe('RevenueCatProvider', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders children without session', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated'
    });

    render(
      <RevenueCatProvider>
        <TestConsumer />
      </RevenueCatProvider>
    );

    expect(screen.getByTestId('is-pro')).toHaveTextContent('Free');
    expect(screen.getByTestId('customer-info')).toHaveTextContent('No Info');
  });

  it('initializes RevenueCat with session', async () => {
    const mockSession = {
      data: {
        user: {
          id: 'test-user-id',
          email: 'test@example.com'
        }
      },
      status: 'authenticated' as const
    };

    mockUseSession.mockReturnValue(mockSession);

    render(
      <RevenueCatProvider>
        <TestConsumer />
      </RevenueCatProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('is-pro')).toHaveTextContent('Free');
    });
  });

  it('provides refreshCustomerInfo function', () => {
    mockUseSession.mockReturnValue({
      data: null,
      status: 'unauthenticated'
    });

    let contextValue: any;
    
    const TestComponent = () => {
      contextValue = React.useContext(RevenueCatContext);
      return <div>Test</div>;
    };

    render(
      <RevenueCatProvider>
        <TestComponent />
      </RevenueCatProvider>
    );

    expect(contextValue).toBeDefined();
    expect(typeof contextValue.refreshCustomerInfo).toBe('function');
  });
});
