import { WorkOS } from '@workos-inc/node';

// Initialize WorkOS client only if API key is provided
export const workos = process.env.WORKOS_API_KEY
  ? new WorkOS(process.env.WORKOS_API_KEY)
  : null;

// WorkOS configuration
export const WORKOS_CONFIG = {
  clientId: process.env.WORKOS_CLIENT_ID!,
  redirectUri: `${process.env.AUTH_URL}/api/auth/callback/workos`,
  connection: process.env.WORKOS_CONNECTION_ID, // Optional: specific connection
  organization: process.env.WORKOS_ORGANIZATION_ID, // Optional: specific organization
};

/**
 * Generate WorkOS authorization URL for SSO
 */
export function getWorkOSAuthorizationUrl(state?: string, domain?: string) {
  if (!workos) {
    throw new Error('WorkOS is not configured. Please set WORKOS_API_KEY environment variable.');
  }

  const params: any = {
    clientId: WORKOS_CONFIG.clientId,
    redirectUri: WORKOS_CONFIG.redirectUri,
    state,
  };

  // Add connection, organization, or domain if available
  if (WORKOS_CONFIG.connection) {
    params.connection = WORKOS_CONFIG.connection;
  } else if (WORKOS_CONFIG.organization) {
    params.organization = WORKOS_CONFIG.organization;
  } else if (domain) {
    params.domain = domain;
  } else {
    // For testing purposes, we can use a generic domain
    // In production, you'd want to specify this properly
    params.provider = 'GoogleOAuth'; // or another provider for testing
  }

  return workos.sso.getAuthorizationUrl(params);
}

/**
 * Exchange authorization code for user profile
 */
export async function getWorkOSProfile(code: string) {
  if (!workos) {
    throw new Error('WorkOS is not configured. Please set WORKOS_API_KEY environment variable.');
  }

  try {
    const { profile } = await workos.sso.getProfileAndToken({
      code,
      clientId: WORKOS_CONFIG.clientId,
    });

    return {
      id: profile.id,
      email: profile.email,
      firstName: profile.firstName,
      lastName: profile.lastName,
      profilePictureUrl: null,
    };
  } catch (error) {
    console.error('WorkOS profile error:', error);
    throw error;
  }
}

/**
 * Get organization details
 */
export async function getWorkOSOrganization(organizationId: string) {
  if (!workos) {
    throw new Error('WorkOS is not configured. Please set WORKOS_API_KEY environment variable.');
  }

  try {
    return await workos.organizations.getOrganization(organizationId);
  } catch (error) {
    console.error('WorkOS organization error:', error);
    throw error;
  }
}

/**
 * List available connections for an organization
 */
export async function getWorkOSConnections(organizationId?: string) {
  if (!workos) {
    throw new Error('WorkOS is not configured. Please set WORKOS_API_KEY environment variable.');
  }

  try {
    const params = organizationId ? { organizationId } : {};
    const { data: connections } = await workos.sso.listConnections(params);
    return connections;
  } catch (error) {
    console.error('WorkOS connections error:', error);
    throw error;
  }
}
