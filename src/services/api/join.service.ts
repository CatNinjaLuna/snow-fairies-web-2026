/**
 * Join Member Service
 * Handles all membership registration and management API calls
 * 
 * @module JoinService
 * @author Snow Fairies Dev Team
 */

import type { 
  JoinMemberRequest, 
  JoinMemberResponse, 
  ApiResponse,
  MemberBenefit 
} from '@/types/api';

// ============= API CONFIGURATION =============

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
const API_VERSION = 'v1';

// ============= MEMBER BENEFITS DATA =============
// This can be moved to a CMS or database later

export const MEMBER_BENEFITS: MemberBenefit[] = [
  {
    id: 'benefit-1',
    title: 'Access to all group events and trips',
    description: 'Join our weekly group rides, special events, and multi-day trips',
    icon: '🎿',
    tier: 'all'
  },
  {
    id: 'benefit-2',
    title: 'Discounted lessons and workshops',
    description: 'Get 20-50% off on all our educational programs',
    icon: '📚',
    tier: 'all'
  },
  {
    id: 'benefit-3',
    title: 'Community support and mentorship',
    description: 'Connect with experienced riders who can help you improve',
    icon: '👥',
    tier: 'all'
  },
  {
    id: 'benefit-4',
    title: 'Gear swaps and equipment advice',
    description: 'Access to our gear library and expert equipment recommendations',
    icon: '🎒',
    tier: 'all'
  },
  {
    id: 'benefit-5',
    title: 'Priority event registration',
    description: 'Get first access to popular events that fill up quickly',
    icon: '⭐',
    tier: 'premium'
  },
  {
    id: 'benefit-6',
    title: 'Free season pass discounts',
    description: 'Exclusive discounts on season passes at partner resorts',
    icon: '🎟️',
    tier: 'premium'
  }
];

// ============= JOIN SERVICE CLASS =============

class JoinService {
  private baseUrl: string;
  
  constructor() {
    this.baseUrl = `${API_BASE_URL}/${API_VERSION}/members`;
  }

  /**
   * Submit a new member registration
   * 
   * @param data - Member registration data
   * @returns Promise with registration response
   * 
   * @example
   * const result = await joinService.registerMember({
   *   email: 'user@example.com',
   *   firstName: 'Jane',
   *   lastName: 'Doe'
   * });
   */
  async registerMember(data: JoinMemberRequest): Promise<ApiResponse<JoinMemberResponse>> {
    try {
      // TODO: Replace with actual API call
      // Simulated API response for development
      
      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        return {
          status: 'error',
          message: 'Invalid email format',
          timestamp: new Date().toISOString(),
          data: {
            success: false,
            message: 'Please enter a valid email address',
            error: {
              code: 'INVALID_EMAIL',
              message: 'Email format is invalid',
              field: 'email'
            }
          }
        };
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Simulate successful registration
      const response: JoinMemberResponse = {
        success: true,
        message: 'Welcome to Snow Fairies! Check your email for next steps.',
        memberId: `SF-${Date.now()}`,
        membershipType: 'basic',
        welcomeEmailSent: true,
        nextSteps: [
          'Check your email for welcome message',
          'Complete your profile',
          'Join our Facebook group',
          'Sign up for your first event'
        ]
      };

      return {
        status: 'success',
        data: response,
        timestamp: new Date().toISOString(),
        requestId: `req-${Date.now()}`
      };

    } catch (error) {
      console.error('Join registration error:', error);
      return {
        status: 'error',
        message: 'Registration failed. Please try again.',
        timestamp: new Date().toISOString()
      };
    }
  }

  /**
   * Check if email is already registered
   * 
   * @param email - Email to check
   * @returns Promise with boolean result
   */
  async checkEmailAvailability(email: string): Promise<boolean> {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate some emails being taken
      const takenEmails = ['admin@snowfairies.org', 'test@example.com'];
      return !takenEmails.includes(email.toLowerCase());
      
    } catch (error) {
      console.error('Email check error:', error);
      return false;
    }
  }

  /**
   * Get member benefits for display
   * 
   * @param tier - Membership tier filter (optional)
   * @returns Array of member benefits
   */
  getMemberBenefits(tier?: 'all' | 'premium' | 'lifetime'): MemberBenefit[] {
    if (!tier || tier === 'all') {
      return MEMBER_BENEFITS;
    }
    
    return MEMBER_BENEFITS.filter(benefit => 
      benefit.tier === 'all' || benefit.tier === tier
    );
  }

  /**
   * Validate member registration data
   * 
   * @param data - Registration data to validate
   * @returns Validation errors or null if valid
   */
  validateRegistration(data: JoinMemberRequest): string[] | null {
    const errors: string[] = [];

    if (!data.email) {
      errors.push('Email is required');
    }

    if (data.email && !data.email.includes('@')) {
      errors.push('Invalid email format');
    }

    if (data.phoneNumber && !/^\d{10,}$/.test(data.phoneNumber.replace(/\D/g, ''))) {
      errors.push('Invalid phone number');
    }

    if (data.emergencyContact) {
      if (!data.emergencyContact.name) {
        errors.push('Emergency contact name is required');
      }
      if (!data.emergencyContact.phone) {
        errors.push('Emergency contact phone is required');
      }
    }

    return errors.length > 0 ? errors : null;
  }

  /**
   * Send member data to analytics service
   * 
   * @param data - Analytics event data
   */
  trackRegistration(data: Partial<JoinMemberRequest>): void {
    // TODO: Implement analytics tracking
    console.log('Analytics: Member registration', {
      event: 'member_join',
      email: data.email,
      experienceLevel: data.experienceLevel,
      timestamp: new Date().toISOString()
    });
  }
}

// Export singleton instance
const joinService = new JoinService();
export default joinService;