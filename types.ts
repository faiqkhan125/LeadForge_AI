
export enum EmailStatus {
  VALID = 'Likely Valid',
  RISKY = 'Risky',
  INVALID = 'Invalid'
}

export enum SubscriptionPlan {
  FREE = 'Free',
  MONTHLY = 'Monthly',
  YEARLY = 'Yearly'
}

export enum PlanStatus {
  ACTIVE = 'Active',
  PENDING_VERIFICATION = 'Pending Verification',
  EXPIRED = 'Expired'
}

export interface BusinessLead {
  id: string;
  name: string;
  category: string;
  address: string;
  website: string | null;
  lat: number;
  lon: number;
  emails: string[];
  status: EmailStatus;
  verificationDetails?: string;
}

export interface SearchQuery {
  country: string;
  city: string;
  category: string;
}

export interface User {
  name: string;
  email: string;
  plan: SubscriptionPlan;
  planStatus: PlanStatus;
  leadsUsed: number;
  leadLimit: number;
  planStartDate: string | null;
  planExpiryDate: string | null;
  paymentScreenshot?: string | null;
}
