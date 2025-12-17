# WorkOS SSO Integration Setup

This guide will help you set up WorkOS Single Sign-On (SSO) integration with Guuday.

## Prerequisites

1. A WorkOS account (sign up at [workos.com](https://workos.com))
2. An organization set up in WorkOS
3. SSO connections configured for your organization

## Step 1: Install WorkOS SDK

The WorkOS SDK has already been installed in this project:

```bash
npm install @workos-inc/node
```

## Step 2: Get WorkOS Credentials

1. **Log in to your WorkOS Dashboard**
2. **Get your API Key:**
   - Go to API Keys section
   - Copy your API Key (starts with `sk_test_` or `sk_live_`)

3. **Get your Client ID:**
   - Go to Configuration → SSO
   - Copy your Client ID

4. **Get your Client Secret:**
   - In the same SSO configuration page
   - Copy your Client Secret

## Step 3: Configure Environment Variables

Add the following variables to your `.env` file:

```bash
# WorkOS SSO
WORKOS_CLIENT_ID="your_client_id_here"
WORKOS_CLIENT_SECRET="your_client_secret_here"
WORKOS_API_KEY="your_api_key_here"

# Optional: Specific connection/organization
WORKOS_CONNECTION_ID="conn_123456789"  # Optional: for specific connection
WORKOS_ORGANIZATION_ID="org_123456789"  # Optional: for specific organization
```

## Step 4: Test the Integration

1. **Test WorkOS Configuration:**
   ```bash
   curl http://localhost:3000/api/workos/test
   ```

2. **Check Available Auth Providers:**
   ```bash
   curl http://localhost:3000/api/auth/providers
   ```
   
   You should now see WorkOS in the list of providers.

## Step 5: Configure SSO in WorkOS Dashboard

1. **Set up your redirect URI:**
   - In WorkOS Dashboard → Configuration → SSO
   - Add redirect URI: `http://localhost:3000/api/auth/callback/workos`
   - For production: `https://yourdomain.com/api/auth/callback/workos`

2. **Configure your SSO connections:**
   - Add SAML, OIDC, or other SSO providers
   - Test the connections in WorkOS dashboard

## Step 6: Update Sign-in Component (Optional)

The WorkOS sign-in button has already been added to the auth component. Users will see:
- Continue with Google
- Continue with GitHub  
- Continue with WorkOS SSO

## Features Included

✅ **WorkOS SDK Integration** - Full WorkOS Node.js SDK integration
✅ **NextAuth.js Provider** - Custom WorkOS provider for NextAuth.js
✅ **Conditional Loading** - WorkOS only loads when properly configured
✅ **Error Handling** - Graceful fallback when WorkOS is not configured
✅ **Test Endpoint** - `/api/workos/test` for testing configuration
✅ **Environment Variables** - Proper environment variable setup

## Troubleshooting

### WorkOS not appearing in providers list
- Check that all required environment variables are set
- Restart your development server after adding environment variables

### Authentication errors
- Verify your redirect URI matches exactly in WorkOS dashboard
- Check that your API key has the correct permissions
- Ensure your organization and connections are properly configured

### Testing locally
- Use `http://localhost:3000` for local development
- Make sure your WorkOS redirect URI includes the correct port

## Production Deployment

When deploying to production:

1. Update `AUTH_URL` to your production domain
2. Update WorkOS redirect URI to production callback URL
3. Use production WorkOS API keys
4. Test the complete SSO flow

## Additional Resources

- [WorkOS Documentation](https://workos.com/docs)
- [WorkOS SSO Guide](https://workos.com/docs/sso)
- [NextAuth.js Custom Providers](https://next-auth.js.org/configuration/providers/oauth)
