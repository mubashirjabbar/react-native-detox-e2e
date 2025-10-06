/** @type {import('jest').Config} */
module.exports = {
  rootDir: '..',
  testTimeout: 120000,
  testMatch: ['<rootDir>/e2e/**/*.e2e.js'],
  reporters: ['detox/runners/jest/reporter'],
  testEnvironment: 'detox/runners/jest/testEnvironment',
  verbose: true,
  maxWorkers: 1,
};
