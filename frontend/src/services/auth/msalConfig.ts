import { Configuration, LogLevel, PopupRequest, RedirectRequest } from '@azure/msal-browser';

// Microsoft Azure AD / Entra ID Client Configuration
// Client ID can be supplied via .env (VITE_AZURE_CLIENT_ID) or fallback to placeholder
export const msalConfig: Configuration = {
  auth: {
    clientId: import.meta.env.VITE_AZURE_CLIENT_ID || '00000000-0000-0000-0000-000000000000',
    authority: import.meta.env.VITE_AZURE_AUTHORITY || 'https://login.microsoftonline.com/common',
    redirectUri: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
    postLogoutRedirectUri: typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173',
  },
  cache: {
    // SECURITY BEST PRACTICE: Use sessionStorage instead of localStorage to prevent
    // persistent token theft in the event of an XSS attack.
    cacheLocation: 'sessionStorage',
  },
  system: {
    loggerOptions: {
      loggerCallback: (level, message, containsPii) => {
        if (containsPii) return; // Never log Personally Identifiable Information
        switch (level) {
          case LogLevel.Error:
            console.error('[MSAL Error]', message);
            return;
          case LogLevel.Warning:
            console.warn('[MSAL Warning]', message);
            return;
        }
      },
      logLevel: LogLevel.Warning,
    },
  },
};

// Standard OpenID Connect & Microsoft Graph scopes
export const loginRequest: PopupRequest = {
  scopes: ['openid', 'profile', 'email', 'User.Read'],
};

export const redirectRequest: RedirectRequest = {
  ...loginRequest,
};
