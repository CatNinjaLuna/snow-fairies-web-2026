# Snow Fairies API Services Documentation

## Overview
This directory contains all API service modules for the Snow Fairies web application. Each service is designed to be modular, testable, and easily replaceable with actual backend implementations.

## Service Architecture

```
src/services/api/
├── join.service.ts      # Member registration and management
├── donate.service.ts    # Donation processing and payment handling
└── README.md           # This documentation
```

## Quick Start for Developers

### 1. Join Service Integration

```typescript
import joinService from '@/services/api/join.service';

// Register a new member
const result = await joinService.registerMember({
  email: 'user@example.com',
  firstName: 'Jane',
  lastName: 'Doe',
  experienceLevel: 'beginner'
});

if (result.status === 'success') {
  console.log('Member ID:', result.data?.memberId);
}
```

### 2. Donate Service Integration

```typescript
import donateService from '@/services/api/donate.service';

// Process a donation
const result = await donateService.processDonation({
  amount: 100,
  donorInfo: {
    email: 'donor@example.com',
    firstName: 'John',
    lastName: 'Smith'
  },
  paymentMethod: {
    type: 'credit_card',
    cardDetails: {
      cardholderName: 'John Smith',
      cardNumber: '4242424242424242',
      expiryMonth: '12',
      expiryYear: '25',
      cvv: '123'
    }
  }
});

if (result.status === 'success') {
  console.log('Transaction ID:', result.data?.transactionId);
}
```

## API Endpoints

### Join Module

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/members/register` | POST | Register new member |
| `/api/v1/members/check-email` | POST | Check email availability |
| `/api/v1/members/benefits` | GET | Get member benefits |
| `/api/v1/members/{id}` | GET | Get member details |
| `/api/v1/members/{id}` | PUT | Update member profile |

### Donate Module

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/donations/process` | POST | Process donation |
| `/api/v1/donations/payment-intent` | POST | Create Stripe payment intent |
| `/api/v1/donations/recurring` | POST | Set up recurring donation |
| `/api/v1/donations/history` | GET | Get donation history |
| `/api/v1/donations/receipt/{id}` | GET | Get donation receipt |

## Environment Variables

Add these to your `.env.local` file:

```bash
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_API_VERSION=v1

# Payment Processing
NEXT_PUBLIC_STRIPE_KEY=pk_test_YOUR_STRIPE_PUBLIC_KEY
STRIPE_SECRET_KEY=sk_test_YOUR_STRIPE_SECRET_KEY

# Optional: Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_MIXPANEL_TOKEN=your_mixpanel_token
```

## Error Handling

All services follow a consistent error response format:

```typescript
{
  status: 'error',
  message: 'Human-readable error message',
  data: {
    success: false,
    error: {
      code: 'ERROR_CODE',
      message: 'Detailed error message',
      field?: 'specific_field', // For validation errors
      details?: any // Additional error context
    }
  }
}
```

## Common Error Codes

### Join Module
- `INVALID_EMAIL` - Email format is invalid
- `EMAIL_EXISTS` - Email already registered
- `MISSING_REQUIRED` - Required field missing
- `REGISTRATION_FAILED` - General registration failure

### Donate Module
- `PAYMENT_FAILED` - Payment processing failed
- `INVALID_CARD` - Card validation failed
- `INSUFFICIENT_FUNDS` - Card has insufficient funds
- `PROCESSING_ERROR` - General processing error
- `VALIDATION_ERROR` - Input validation failed

## Testing

### Mock Mode
Services include mock responses for development. To enable:

```typescript
// In your service file
const MOCK_MODE = process.env.NEXT_PUBLIC_MOCK_API === 'true';
```

### Unit Tests
```bash
# Run tests
npm test

# Run specific service tests
npm test join.service
npm test donate.service
```

## Migration Guide

### Replacing Mock with Real API

1. **Update Base URL**: Change `API_BASE_URL` in service files
2. **Add Authentication**: Implement token management
3. **Update Request Headers**: Add required auth headers
4. **Handle CORS**: Configure CORS settings if needed
5. **Update Error Handling**: Match backend error format

Example migration:

```typescript
// Before (Mock)
async registerMember(data: JoinMemberRequest) {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockResponse;
}

// After (Real API)
async registerMember(data: JoinMemberRequest) {
  const response = await fetch(`${this.baseUrl}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getAuthToken()}`
    },
    body: JSON.stringify(data)
  });
  
  return await response.json();
}
```

## Security Considerations

1. **Never store sensitive data**: Card numbers, CVV should be tokenized
2. **Use HTTPS**: All API calls should use HTTPS in production
3. **Implement rate limiting**: Prevent abuse of endpoints
4. **Validate all inputs**: Both client and server side
5. **Sanitize user data**: Prevent XSS and injection attacks

## Support

For questions or issues:
- Check existing issues in the repository
- Contact the development team
- Review API documentation

## Contributing

1. Follow TypeScript best practices
2. Add comprehensive error handling
3. Include JSDoc comments
4. Write unit tests for new methods
5. Update this README for significant changes