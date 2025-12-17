import { OAuthConfig, OAuthUserConfig } from "next-auth/providers/oauth";

export interface SlashdoorProfile {
  id: string;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  avatar?: string;
  verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function SlashdoorProvider<P extends SlashdoorProfile>(
  options: OAuthUserConfig<P>
): OAuthConfig<P> {
  return {
    id: "slashdoor",
    name: "Slashdoor",
    type: "oauth",
    authorization: {
      url: "https://auth.allnine.cloud/oauth/authorize",
      params: {
        scope: "openid profile email",
        response_type: "code",
      },
    },
    token: "https://auth.allnine.cloud/oauth/token",
    userinfo: "https://auth.allnine.cloud/oauth/userinfo",
    client: {
      token_endpoint_auth_method: "client_secret_post",
    },
    profile(profile) {
      return {
        id: profile.id,
        name: profile.name || `${profile.firstName} ${profile.lastName}`.trim(),
        email: profile.email,
        image: profile.avatar,
      };
    },
    style: {
      logo: "https://auth.allnine.cloud/logo.svg",
      logoDark: "https://auth.allnine.cloud/logo-dark.svg",
      bg: "#000",
      text: "#fff",
      bgDark: "#fff",
      textDark: "#000",
    },
    options,
  };
}
