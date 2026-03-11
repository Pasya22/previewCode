export default {
  preset: 'ts-jest',
  testEnvironment: 'jest-environment-jsdom',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  roots: ['src'],
  collectCoverage: true,
  testPathIgnorePatterns: ['/node_modules/'],
  moduleNameMapper: {
    '@/(.*)': '<rootDir>/src/$1',
    'assets/(.*):': '<rootDir>/src/assets/$1',
    'core/(.*):': '<rootDir>/src/core/$1',
    'shared/(.*):': '<rootDir>/src/shared/$1',
  },
};
