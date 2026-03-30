# Testing Guide

This guide explains how to write and run tests for the boilerplate application.

## Overview

The project uses the following testing stack:

- **Test Runner:** Jest (via Next.js)
- **Component Testing:** React Testing Library
- **Mocking:** Jest mocks for Firebase, Stripe, external APIs
- **Coverage:** Automated coverage tracking with thresholds per critical paths

## Running Tests

### Run all tests
```bash
pnpm test
```

### Run tests in watch mode
```bash
pnpm test:watch
```

### Run tests with coverage report
```bash
pnpm test --coverage
```

### Run tests for specific file
```bash
pnpm test auth-context.test
```

## Test Structure

Tests are organized alongside source files in `__tests__/` directories.

```
src/
  components/
    auth/
      auth-context.tsx
      __tests__/
        auth-context.test.tsx  <-- Component tests
  app/
    api/
      donations/
        webhook/
          route.ts
        __tests__/
          webhook.test.ts       <-- API route tests
```

## Writing Component Tests

### Template: Basic Component Test

```typescript
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MyComponent } from '@/components/MyComponent'

describe('MyComponent', () => {
  it('should render without crashing', () => {
    render(<MyComponent />)
    expect(screen.getByText(/expected text/)).toBeInTheDocument()
  })

  it('should handle user interaction', async () => {
    const user = userEvent.setup()
    render(<MyComponent />)
    
    const button = screen.getByRole('button', { name: /click me/i })
    await user.click(button)
    
    await waitFor(() => {
      expect(screen.getByText(/after click/)).toBeInTheDocument()
    })
  })
})
```

### Best Practices

- **Query elements by role/label** (not test-id unless necessary)
  ```typescript
  screen.getByRole('button', { name: /sign in/i })
  screen.getByLabelText(/email/i)
  ```

- **Test user behavior**, not implementation details
  ```typescript
  // Good: Simulate what user does
  await user.click(screen.getByRole('button'))
  
  // Avoid: Testing internal state
  expect(component.state.clicked).toBe(true)
  ```

- **Use waitFor for async operations**
  ```typescript
  await waitFor(() => {
    expect(screen.getByText(/data loaded/)).toBeInTheDocument()
  })
  ```

## Writing API Route Tests

### Template: API Route Test

```typescript
import { POST } from '@/app/api/route-path/route'
import { NextRequest, NextResponse } from 'next/server'

jest.mock('@/lib/service', () => ({
  someFunction: jest.fn(),
}))

describe('POST /api/route-path', () => {
  it('should return 200 on success', async () => {
    // Create mock request
    const mockRequest = new NextRequest('http://localhost:3000/api/route-path', {
      method: 'POST',
      body: JSON.stringify({ key: 'value' }),
    })

    const response = await POST(mockRequest)
    expect(response.status).toBe(200)
  })

  it('should return 400 on invalid input', async () => {
    const mockRequest = new NextRequest('http://localhost:3000/api/route-path', {
      method: 'POST',
      body: JSON.stringify({ invalid: 'data' }),
    })

    const response = await POST(mockRequest)
    expect(response.status).toBe(400)
  })
})
```

## Coverage Thresholds

Coverage requirements are enforced by Jest:

- **Global:** 70% lines, 60% branches, 70% functions, 70% statements
- **Critical Paths:**
  - `src/components/auth/`: 85% lines, 80% branches, 85% functions
  - `src/lib/donations/`: 85% lines, 85% branches, 85% functions
  - `src/app/api/`: 80% lines, 75% branches, 80% functions

To check current coverage:
```bash
pnpm test --coverage
```

## Mocking External Services

### Firebase Auth

```typescript
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(),
  onAuthStateChanged: jest.fn((auth, callback) => {
    callback(null) // Simulate no user
    return jest.fn() // unsubscribe
  }),
  signInWithPopup: jest.fn(),
  signOut: jest.fn(),
}))
```

### Stripe

```typescript
jest.mock('stripe', () => {
  return jest.fn(() => ({
    paymentIntents: {
      create: jest.fn(),
    },
    webhooks: {
      constructEvent: jest.fn(),
    },
  }))
})
```

### Environment Variables

Mock server environment in `jest.setup.ts`:

```typescript
jest.mock('@/lib/env/server', () => ({
  serverEnv: {
    STRIPE_SECRET_KEY: 'sk_test_mock',
    FIREBASE_PROJECT_ID: 'test-project',
  },
  requireServerEnv: (key: string) => {
    const env: Record<string, string> = {
      STRIPE_SECRET_KEY: 'sk_test_mock',
    }
    return env[key] || ''
  },
}))
```

## Testing Authentication Flows

### Test Protected Routes

```typescript
import { ProtectedRoute } from '@/components/auth/protected-route'
import { render, screen } from '@testing-library/react'

jest.mock('@/components/auth/auth-context', () => ({
  useAuth: jest.fn(() => ({
    user: null, // Anonymous
    status: 'anonymous',
  })),
}))

it('should redirect anonymous users', () => {
  // Mock useRouter
  jest.mock('next/router', () => ({
    useRouter: jest.fn(() => ({
      push: jest.fn(),
      query: { asPath: '/dashboard' },
    })),
  }))

  render(
    <ProtectedRoute>
      <div>Protected Content</div>
    </ProtectedRoute>
  )

  // Verify redirect was triggered
  expect(screen.queryByText(/Protected Content/)).not.toBeInTheDocument()
})
```

## Testing Webhooks (Idempotency)

```typescript
describe('Webhook idempotency', () => {
  it('should not reprocess duplicate events', async () => {
    const mockRepository = require('@/lib/donations/repository')
    
    mockRepository.hasProcessedStripeEvent.mockResolvedValueOnce(true)

    // Call webhook with same event ID twice
    const response1 = await POST(mockRequest)
    const response2 = await POST(mockRequest)

    expect(response1.status).toBe(200)
    expect(response2.status).toBe(200) // Idempotent
    expect(mockRepository.upsertDonationFromPaymentIntent).toHaveBeenCalledTimes(1)
  })
})
```

## Testing Rate Limiting

```typescript
import { isAIRateLimited } from '@/lib/ai/rate-limit'

describe('Rate limiting', () => {
  it('should block requests exceeding rate limit', () => {
    const clientIp = '192.168.1.1'
    
    // Simulate 20 requests (at limit)
    for (let i = 0; i < 20; i++) {
      expect(isAIRateLimited(clientIp)).toBe(false)
    }

    // 21st request should be blocked
    expect(isAIRateLimited(clientIp)).toBe(true)
  })
})
```

## CI/CD Integration

Tests run automatically on every PR via GitHub Actions:

```bash
# .github/workflows/quality-gates.yml triggers:
pnpm lint    # ESLint validation
pnpm typecheck  # TypeScript compilation
pnpm test    # Jest with coverage thresholds
```

All tests must pass before merging to main.

## Debugging Tests

### Run single test file
```bash
pnpm test auth-context.test
```

### Run tests matching pattern
```bash
pnpm test --testNamePattern="should render"
```

### Debug with verbose output
```bash
pnpm test --verbose
```

### Print coverage for specific path
```bash
pnpm test --coverage --collectCoverageFrom="src/components/auth/**"
```

## Common Issues

### Issue: "ReferenceError: React is not defined"
**Solution:** Add `import React from 'react'` at top of test file

### Issue: "Cannot find module" warnings
**Solution:** Verify mock paths match alias in `tsconfig.json` (e.g., `@/` → `src/`)

### Issue: "Act" warnings during async operations
**Solution:** Wrap async operations in `waitFor()`:
```typescript
await waitFor(() => {
  expect(element).toBeInTheDocument()
})
```

### Issue: Jest cache stale
**Solution:** Clear Jest cache:
```bash
pnpm test --clearCache
```

---

**Last Updated:** 2026-03-30
