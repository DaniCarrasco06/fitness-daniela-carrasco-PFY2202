module.exports = {
  testEnvironment: 'jest-fixed-jsdom',
  setupFilesAfterEnv: ['<rootDir>/tests/setup.jsx'],
  testMatch: ['<rootDir>/tests/**/*.test.jsx'],
  collectCoverageFrom: ['src/**/*.{js,jsx}', '!src/main.jsx'],
  coverageThreshold: {
    global: { statements: 70, functions: 70, lines: 70 },
  },
};
