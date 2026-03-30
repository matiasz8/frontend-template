import '@testing-library/jest-dom'

// Mock Firebase Admin SDK for tests
jest.mock('firebase-admin/app', () => ({
  getApp: jest.fn(() => ({
    firestore: jest.fn(),
  })),
  initializeApp: jest.fn(),
}))

jest.mock('firebase-admin/auth', () => ({
  getAuth: jest.fn(() => ({
    verifyIdToken: jest.fn(),
  })),
}))

jest.mock('firebase-admin/firestore', () => {
  const mockFirestore = {
    collection: jest.fn().mockReturnThis(),
    doc: jest.fn().mockReturnThis(),
    get: jest.fn(),
    set: jest.fn(),
    update: jest.fn(),
    query: jest.fn().mockReturnThis(),
    where: jest.fn().mockReturnThis(),
    orderBy: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
  }

  return {
    getFirestore: jest.fn(() => mockFirestore),
  }
})

// Suppress console logs during tests
global.console = {
  ...console,
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  // Keep error for debugging
}
