
import { User, SubscriptionPlan, PlanStatus } from '../types.ts';

const ACCOUNTS_KEY = 'leadforge_accounts';
const SESSION_KEY = 'leadforge_session';

export interface UserAccount {
  email: string;
  passwordHash: string;
  profile: User;
}

// Robust hash simulation for Unicode support
const hashPassword = (password: string): string => {
  try {
    const utf8 = encodeURIComponent(password).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16)));
    return btoa(utf8).split('').reverse().join('');
  } catch (e) {
    return btoa(password.replace(/[^\x00-\x7F]/g, "")).split('').reverse().join('');
  }
};

export const authService = {
  signup: (email: string, password: string): { success: boolean; message: string } => {
    try {
      const accounts: UserAccount[] = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      
      if (accounts.some(acc => acc.email === email)) {
        return { success: false, message: 'An account with this email already exists.' };
      }

      const newUser: User = {
        name: email.split('@')[0],
        email: email,
        plan: SubscriptionPlan.FREE,
        planStatus: PlanStatus.ACTIVE,
        leadsUsed: 0,
        leadLimit: 100,
        planStartDate: new Date().toISOString(),
        planExpiryDate: null
      };

      const newAccount: UserAccount = {
        email,
        passwordHash: hashPassword(password),
        profile: newUser
      };

      accounts.push(newAccount);
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
      return { success: true, message: 'Account created successfully.' };
    } catch (e) {
      return { success: false, message: 'Storage error occurred.' };
    }
  },

  signin: (email: string, password: string): { success: boolean; user?: User; message?: string } => {
    try {
      const accounts: UserAccount[] = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '[]');
      const account = accounts.find(acc => acc.email === email);

      if (!account || account.passwordHash !== hashPassword(password)) {
        return { success: false, message: 'Invalid email or password.' };
      }

      localStorage.setItem(SESSION_KEY, JSON.stringify(account.profile));
      return { success: true, user: account.profile };
    } catch (e) {
      return { success: false, message: 'Session error occurred.' };
    }
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
  },

  getSession: (): User | null => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }
};
