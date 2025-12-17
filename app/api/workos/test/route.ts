import { NextRequest, NextResponse } from 'next/server';
import { workos, getWorkOSAuthorizationUrl } from '@/lib/workos';

export async function GET(request: NextRequest) {
  try {
    // Check basic configuration
    const config = {
      clientId: process.env.WORKOS_CLIENT_ID ? 'Set' : 'Not set',
      clientSecret: process.env.WORKOS_CLIENT_SECRET ? 'Set' : 'Not set',
      apiKey: process.env.WORKOS_API_KEY ? 'Set' : 'Not set',
      redirectUri: `${process.env.AUTH_URL}/api/auth/callback/workos`,
      connectionId: process.env.WORKOS_CONNECTION_ID ? 'Set' : 'Not set',
      organizationId: process.env.WORKOS_ORGANIZATION_ID ? 'Set' : 'Not set',
    };

    // Test WorkOS connection only if we have the minimum required config
    let authUrl = null;
    let testError = null;

    if (process.env.WORKOS_CLIENT_ID && process.env.WORKOS_API_KEY) {
      try {
        // Try to generate auth URL with domain parameter for testing
        authUrl = getWorkOSAuthorizationUrl('test-state');
      } catch (error) {
        testError = error instanceof Error ? error.message : 'Unknown error';
      }
    }

    return NextResponse.json({
      success: !testError && !!authUrl,
      message: testError ? 'WorkOS configuration incomplete' : 'WorkOS SDK is properly configured',
      authUrl,
      config,
      error: testError,
      note: testError ? 'You may need to set WORKOS_CONNECTION_ID, WORKOS_ORGANIZATION_ID, or configure a domain in WorkOS dashboard' : null
    });
  } catch (error) {
    console.error('WorkOS test error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
