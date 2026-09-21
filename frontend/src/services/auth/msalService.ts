import {
  PublicClientApplication,
  AccountInfo,
  AuthenticationResult,
  InteractionRequiredAuthError,
} from '@azure/msal-browser';
import { msalConfig, loginRequest } from './msalConfig';
import { UserProfile } from '../../types';

export interface MicrosoftUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  tenantId?: string;
  isAuthenticated: boolean;
  isMock?: boolean;
}

class MsalAuthService {
  private msalInstance: PublicClientApplication | null = null;
  private isInitialized = false;
  private activeAccount: AccountInfo | null = null;

  public async initialize(): Promise<void> {
    if (this.isInitialized && this.msalInstance) {
      return;
    }

    try {
      this.msalInstance = new PublicClientApplication(msalConfig);
      await this.msalInstance.initialize();

      // Handle redirect flow if returning from Microsoft login redirect
      const redirectResponse = await this.msalInstance.handleRedirectPromise();
      if (redirectResponse?.account) {
        this.activeAccount = redirectResponse.account;
        this.msalInstance.setActiveAccount(redirectResponse.account);
      } else {
        const currentAccounts = this.msalInstance.getAllAccounts();
        if (currentAccounts.length > 0) {
          this.activeAccount = currentAccounts[0];
          this.msalInstance.setActiveAccount(currentAccounts[0]);
        }
      }

      this.isInitialized = true;
    } catch (error) {
      console.warn('[MSAL Initialization Error]', error);
      this.isInitialized = true;
    }
  }

  public isConfigured(): boolean {
    const clientId = msalConfig.auth.clientId;
    return Boolean(clientId && clientId !== '00000000-0000-0000-0000-000000000000');
  }

  public async login(): Promise<MicrosoftUser | null> {
    await this.initialize();

    if (!this.msalInstance) {
      throw new Error('MSAL instance could not be initialized.');
    }

    // If Azure App Registration is configured, trigger real Microsoft Identity popup
    if (this.isConfigured()) {
      try {
        const response: AuthenticationResult = await this.msalInstance.loginPopup(loginRequest);
        if (response.account) {
          this.activeAccount = response.account;
          this.msalInstance.setActiveAccount(response.account);
          return this.mapAccountToUser(response.account, false);
        }
      } catch (popupError: any) {
        // If popup was blocked by browser or failed, fallback to redirect
        if (popupError.name === 'BrowserAuthError' && popupError.errorCode === 'popup_window_error') {
          await this.msalInstance.loginRedirect(loginRequest);
          return null;
        }
        throw popupError;
      }
    }

    // If running in development without an Azure Client ID configured yet:
    // Prompt user for their Microsoft account email to create a simulated authenticated session
    return null;
  }

  public async loginWithEmail(email: string, displayName?: string): Promise<MicrosoftUser> {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = displayName?.trim() || cleanEmail.split('@')[0];
    
    // Store in sessionStorage so it behaves like real MSAL session storage
    const devAccount: MicrosoftUser = {
      id: `ms_${Math.abs(cleanEmail.split('').reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0))}`,
      name: cleanName,
      email: cleanEmail,
      avatar: '🛡️',
      role: 'Microsoft Student (Entra ID)',
      tenantId: 'microsoft.onmicrosoft.com',
      isAuthenticated: true,
      isMock: !this.isConfigured(),
    };

    sessionStorage.setItem('lms_active_ms_user', JSON.stringify(devAccount));
    return devAccount;
  }

  public async logout(): Promise<void> {
    sessionStorage.removeItem('lms_active_ms_user');

    if (this.msalInstance && this.activeAccount && this.isConfigured()) {
      try {
        await this.msalInstance.logoutPopup({
          account: this.activeAccount,
          postLogoutRedirectUri: window.location.origin,
        });
      } catch {
        await this.msalInstance.logoutRedirect();
      }
    }

    this.activeAccount = null;
  }

  public async getCurrentUser(): Promise<MicrosoftUser | null> {
    await this.initialize();

    // Check MSAL active account first
    if (this.msalInstance) {
      const active = this.msalInstance.getActiveAccount() || this.msalInstance.getAllAccounts()[0];
      if (active) {
        this.activeAccount = active;
        return this.mapAccountToUser(active, false);
      }
    }

    // Check sessionStorage fallback
    const stored = sessionStorage.getItem('lms_active_ms_user');
    if (stored) {
      try {
        return JSON.parse(stored) as MicrosoftUser;
      } catch {
        sessionStorage.removeItem('lms_active_ms_user');
      }
    }

    return null;
  }

  public async getAccessToken(): Promise<string | null> {
    await this.initialize();

    if (!this.msalInstance || !this.activeAccount || !this.isConfigured()) {
      return null;
    }

    try {
      const response = await this.msalInstance.acquireTokenSilent({
        ...loginRequest,
        account: this.activeAccount,
      });
      return response.accessToken;
    } catch (error) {
      if (error instanceof InteractionRequiredAuthError) {
        const response = await this.msalInstance.acquireTokenPopup(loginRequest);
        return response.accessToken;
      }
      return null;
    }
  }

  private mapAccountToUser(account: AccountInfo, isMock: boolean): MicrosoftUser {
    const email = account.username || (account.idTokenClaims as any)?.email || 'student@microsoft.com';
    const name = account.name || email.split('@')[0];

    return {
      id: `ms_${account.homeAccountId || account.localAccountId}`,
      name,
      email,
      avatar: '🛡️',
      role: 'Microsoft Student (Entra ID)',
      tenantId: account.tenantId,
      isAuthenticated: true,
      isMock,
    };
  }
}

export const msalService = new MsalAuthService();
