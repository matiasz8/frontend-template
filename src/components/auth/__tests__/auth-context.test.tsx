import React, { ReactNode } from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AuthProvider, useAuth } from '@/components/auth/auth-context'

// Mock Firebase auth
jest.mock('firebase/auth', () => ({
  getAuth: jest.fn(),
  onAuthStateChanged: jest.fn((auth, callback) => {
    // Simulate initial loading state
    setTimeout(() => callback(null), 100)
    return jest.fn() // unsubscribe
  }),
  signInWithPopup: jest.fn(),
  signOut: jest.fn(),
}))

jest.mock('@/lib/env/server', () => ({
  serverEnv: {
    NEXT_PUBLIC_FIREBASE_API_KEY: 'test-key',
  },
}))

describe('AuthProvider & useAuth', () => {
  const TestComponent = () => {
    const { user, status, isConfigured, signIn, signOut } = useAuth()

    return (
      <div>
        <p>Status: {status}</p>
        <p>Configured: {isConfigured ? 'yes' : 'no'}</p>
        <p>User: {user?.uid || 'none'}</p>
        <button onClick={signIn}>Sign In</button>
        <button onClick={signOut}>Sign Out</button>
      </div>
    )
  }

  it('should render AuthProvider without crashing', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    expect(screen.getByText(/Status:/)).toBeInTheDocument()
  })

  it('should start in loading state', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    expect(screen.getByText(/Status: loading/)).toBeInTheDocument()
  })

  it('should transition to anonymous state when no user', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    await waitFor(() => {
      expect(screen.getByText(/Status: anonymous/)).toBeInTheDocument()
    })
  })

  it('should show configured as yes', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    expect(screen.getByText(/Configured: yes/)).toBeInTheDocument()
  })

  it('should have sign in and sign out buttons', () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Sign Out/i })).toBeInTheDocument()
  })
})
