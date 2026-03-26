/**
 * Donation Service
 * Handles all donation processing and payment API calls
 * 
 * @module DonateService
 * @author Snow Fairies Dev Team
 */

import type { 
  DonateRequest, 
  DonateResponse, 
  ApiResponse,
  DonationImpact 
} from '@/types/api';

// ============= API CONFIGURATION =============

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const API_VERSION = 'v1';
const STRIPE_PUBLIC_KEY = process.env.NEXT_PUBLIC_STRIPE_KEY || '';

// ============= DONATION AMOUNTS & IMPACTS =============

export const PRESET_AMOUNTS = [5, 10, 50, 100, 500] as const;

export const DONATION_IMPACTS: DonationImpact[] = [
  {
    amount: 5,
    impact: 'Provides a day pass discount',
    description: 'Helps one woman access the mountain for a day',
    exampleCount: 1
  },
  {
    amount: 10,
    impact: 'Covers transportation costs',
    description: 'Enables carpooling to the mountain for beginners',
    exampleCount: 2
  },
  {
    amount: 50,
    impact: 'Sponsors a workshop spot',
    description: 'Allows a beginner to attend a full-day workshop',
    exampleCount: 1
  },
  {
    amount: 100,
    impact: 'Equipment rental coverage',
    description: 'Provides full gear rental for a first-timer',
    exampleCount: 1
  },
  {
    amount: 500,
    impact: 'Full season scholarship',
    description: 'Sponsors one woman for an entire season including pass and equipment',
    exampleCount: 1
  },
  {
    amount: 1000,
    impact: 'Program development',
    description: 'Helps create new programs and expand our reach',
    exampleCount: 5
  }
];

// ============= DONATION SERVICE CLASS =============

class DonateService {
  private baseUrl: string;
  
  constructor() {
    this.baseUrl = `${API_BASE_URL}/${API_VERSION}/donations`;
  }

  /**
   * Process a donation
   * 
   * @param data - Donation request data
   * @returns Promise with donation response
   * 
   * @example
   * const result = await donateService.processDonation({
   *   amount: 100,
   *   donorInfo: { email: 'donor@example.com' },
   *   paymentMethod: { type: 'credit_card', ... }
   * });
   */
  async processDonation(data: DonateRequest): Promise<ApiResponse<DonateResponse>> {
    try {
      // Validate donation data
      const validationErrors = this.validateDonation(data);
      if (validationErrors) {
        return {
          status: 'error',
          message: validationErrors.join(', '),
          timestamp: new Date().toISOString(),
          data: {
            success: false,
            message: 'Validation failed',
            error: {
              code: 'VALIDATION_ERROR',
              message: validationErrors.join(', '),
              details: validationErrors
            }
          }
        };
      }

      // TODO: Integrate with actual payment processor (Stripe, PayPal, etc.)
      // This is a simulated response for development

      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate successful donation
      const response: DonateResponse = {
        success: true,
        message: 'Thank you for your generous donation!',
        transactionId: `TXN-${Date.now()}`,
        receiptUrl: `https://snowfairies.org/receipts/${Date.now()}`,
        taxReceiptNumber: `SF-TAX-${Date.now()}`,
        donationSummary: {
          amount: data.amount,
          currency: data.currency || 'USD',
          date: new Date().toISOString(),
          fund: data.designatedFund || 'general',
          isRecurring: data.isRecurring || false
        }
      };

      // Track donation for analytics
      this.trackDonation(data);

      return {
        status: 'success',
        data: response,
        timestamp: new Date().toISOString(),
        requestId: `req-${Date.now()}`
      };

    } catch (error) {
      console.error('Donation processing error:', error);
      return {
        status: 'error',
        message: 'Donation failed. Please try again.',
        timestamp: new Date().toISOString(),
        data: {
          success: false,
          message: 'Processing failed',
          error: {
            code: 'PROCESSING_ERROR',
            message: 'Unable to process donation at this time',
            details: error
          }
        }
      };
    }
  }

  /**
   * Create a payment intent for Stripe
   * 
   * @param amount - Donation amount in cents
   * @returns Promise with payment intent
   */
  async createPaymentIntent(amount: number): Promise<any> {
    try {
      // TODO: Implement Stripe payment intent creation
      const response = await fetch(`${this.baseUrl}/payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount * 100, // Convert to cents
          currency: 'usd',
          metadata: {
            type: 'donation',
            organization: 'Snow Fairies'
          }
        })
      });

      return await response.json();
    } catch (error) {
      console.error('Payment intent creation error:', error);
      throw error;
    }
  }

  /**
   * Validate donation data
   * 
   * @param data - Donation data to validate
   * @returns Array of validation errors or null if valid
   */
  validateDonation(data: DonateRequest): string[] | null {
    const errors: string[] = [];

    // Amount validation
    if (!data.amount || data.amount <= 0) {
      errors.push('Donation amount must be greater than 0');
    }

    if (data.amount > 10000) {
      errors.push('For donations over $10,000, please contact us directly');
    }

    // Donor info validation
    if (!data.donorInfo.email) {
      errors.push('Email is required');
    }

    if (data.donorInfo.email && !this.isValidEmail(data.donorInfo.email)) {
      errors.push('Invalid email format');
    }

    // Payment method validation
    if (data.paymentMethod.type === 'credit_card' || data.paymentMethod.type === 'debit_card') {
      if (!data.paymentMethod.cardDetails?.cardholderName) {
        errors.push('Cardholder name is required');
      }

      if (!data.paymentMethod.cardDetails?.cardNumber) {
        errors.push('Card number is required');
      }

      if (data.paymentMethod.cardDetails?.cardNumber) {
        const cleanedNumber = data.paymentMethod.cardDetails.cardNumber.replace(/\s/g, '');
        if (!this.isValidCardNumber(cleanedNumber)) {
          errors.push('Invalid card number');
        }
      }

      if (!data.paymentMethod.cardDetails?.cvv) {
        errors.push('CVV is required');
      }
    }

    return errors.length > 0 ? errors : null;
  }

  /**
   * Format card number for display (mask all but last 4 digits)
   * 
   * @param cardNumber - Full card number
   * @returns Masked card number
   */
  maskCardNumber(cardNumber: string): string {
    const cleaned = cardNumber.replace(/\s/g, '');
    const last4 = cleaned.slice(-4);
    return `****-****-****-${last4}`;
  }

  /**
   * Get donation impact based on amount
   * 
   * @param amount - Donation amount
   * @returns Impact description
   */
  getDonationImpact(amount: number): DonationImpact | undefined {
    // Find the closest impact tier
    return DONATION_IMPACTS
      .sort((a, b) => b.amount - a.amount)
      .find(impact => amount >= impact.amount);
  }

  /**
   * Calculate tax deduction estimate
   * 
   * @param amount - Donation amount
   * @returns Estimated tax deduction
   */
  calculateTaxDeduction(amount: number): number {
    // Simplified calculation - actual tax benefits vary by jurisdiction
    // This is for display purposes only
    const estimatedTaxRate = 0.25; // 25% tax bracket
    return amount * estimatedTaxRate;
  }

  /**
   * Send donation data to analytics service
   * 
   * @param data - Analytics event data
   */
  private trackDonation(data: Partial<DonateRequest>): void {
    // TODO: Implement analytics tracking (Google Analytics, Mixpanel, etc.)
    console.log('Analytics: Donation processed', {
      event: 'donation_complete',
      amount: data.amount,
      currency: data.currency || 'USD',
      fund: data.designatedFund || 'general',
      isRecurring: data.isRecurring || false,
      timestamp: new Date().toISOString()
    });
  }

  /**
   * Validate email format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Basic card number validation (Luhn algorithm)
   */
  private isValidCardNumber(cardNumber: string): boolean {
    // Remove spaces and check if it's all digits
    const cleaned = cardNumber.replace(/\s/g, '');
    if (!/^\d+$/.test(cleaned)) return false;
    
    // Check length (most cards are 13-19 digits)
    if (cleaned.length < 13 || cleaned.length > 19) return false;
    
    // Luhn algorithm
    let sum = 0;
    let isEven = false;
    
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i], 10);
      
      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }
      
      sum += digit;
      isEven = !isEven;
    }
    
    return sum % 10 === 0;
  }

  /**
   * Get Stripe public key for client-side integration
   */
  getStripePublicKey(): string {
    return STRIPE_PUBLIC_KEY;
  }
}

// Export singleton instance
const donateService = new DonateService();
export default donateService;