import { OAuthConfig, OAuthUserConfig } from "next-auth/providers/oauth";

export interface WorkOSProfile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profilePictureUrl?: string;
}

export default function WorkOSProvider<P extends WorkOSProfile>(
  options: OAuthUserConfig<P>
): OAuthConfig<P> {
  return {
    id: "workos",
    name: "WorkOS SSO",
    type: "oauth",
    authorization: {
      url: "https://api.workos.com/sso/authorize",
      params: {
        client_id: process.env.WORKOS_CLIENT_ID!,
        redirect_uri: `${process.env.AUTH_URL}/api/auth/callback/workos`,
        response_type: "code",
        state: "nextauth-state",
      },
    },
    token: "https://api.workos.com/sso/token",
    userinfo: "https://api.workos.com/sso/profile",
    profile(profile) {
      return {
        id: profile.id,
        name: `${profile.firstName || ''} ${profile.lastName || ''}`.trim() || profile.email,
        email: profile.email,
        image: profile.profilePictureUrl,
      };
    },
    style: {
      logo: "https://workos.com/images/logo-workos.svg",
      logoDark: "https://workos.com/images/logo-workos.svg",
      bg: "#6363f1",
      text: "#fff",
      bgDark: "#6363f1",
      textDark: "#fff",
    },
    options,
  };
}
