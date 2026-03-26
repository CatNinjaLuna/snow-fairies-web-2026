// API Types and Interfaces for Snow Fairies Web Application

// ============= JOIN MODULE TYPES =============

export interface JoinMemberRequest {
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  experienceLevel?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  preferredActivities?: ('skiing' | 'snowboarding' | 'both')[];
  location?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  marketingConsent?: boolean;
  termsAccepted?: boolean;
}

export interface JoinMemberResponse {
  success: boolean;
  message: string;
  memberId?: string;
  membershipType?: 'basic' | 'premium' | 'lifetime';
  welcomeEmailSent?: boolean;
  nextSteps?: string[];
  error?: {
    code: string;
    message: string;
    field?: string;
  };
}

// ============= DONATE MODULE TYPES =============

export interface DonateRequest {
  // Donation Information
  amount: number;
  currency?: 'USD' | 'CAD';
  isRecurring?: boolean;
  recurringFrequency?: 'monthly' | 'quarterly' | 'yearly';
  designatedFund?: 'general' | 'scholarship' | 'equipment' | 'events';
  
  // Donor Information
  donorInfo: {
    email: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    isAnonymous?: boolean;
    organization?: string;
  };
  
  // Payment Information
  paymentMethod: {
    type: 'credit_card' | 'debit_card' | 'paypal' | 'bank_transfer';
    cardDetails?: {
      cardholderName: string;
      cardNumber: string; // Should be encrypted/tokenized
      expiryMonth: string;
      expiryYear: string;
      cvv: string; // Should be encrypted/tokenized
      last4?: string; // For display purposes only
    };
    paypalEmail?: string;
  };
  
  // Billing Address
  billingAddress?: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  
  // Additional Options
  tributeGift?: {
    type: 'honor' | 'memory';
    honoree: string;
    notifyName?: string;
    notifyEmail?: string;
    notifyMessage?: string;
  };
  
  companyMatch?: {
    companyName: string;
    willSubmitMatch: boolean;
  };
  
  mailingList?: boolean;
  taxReceipt?: boolean;
}

export interface DonateResponse {
  success: boolean;
  message: string;
  transactionId?: string;
  receiptUrl?: string;
  taxReceiptNumber?: string;
  donationSummary?: {
    amount: number;
    currency: string;
    date: string;
    fund: string;
    isRecurring: boolean;
  };
  error?: {
    code: 'PAYMENT_FAILED' | 'INVALID_CARD' | 'INSUFFICIENT_FUNDS' | 'PROCESSING_ERROR' | 'VALIDATION_ERROR';
    message: string;
    details?: any;
  };
}

// ============= SHARED TYPES =============

export interface ApiResponse<T> {
  data?: T;
  status: 'success' | 'error' | 'pending';
  message?: string;
  timestamp: string;
  requestId?: string;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageSize: number;
  currentPage: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

// ============= MEMBER BENEFITS (for display) =============

export interface MemberBenefit {
  id: string;
  title: string;
  description: string;
  icon?: string;
  tier: 'all' | 'premium' | 'lifetime';
}

export interface DonationImpact {
  amount: number;
  impact: string;
  description?: string;
  exampleCount?: number;
}

// ============= API CONFIGURATION =============

export interface ApiConfig {
  baseUrl: string;
  apiVersion: string;
  timeout: number;
  headers: Record<string, string>;
  retryAttempts?: number;
  retryDelay?: number;
}