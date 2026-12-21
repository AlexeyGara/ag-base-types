// Configures Jest to run the TypeScript unit tests and enforce full coverage.
// Run with `pnpm test` or `pnpm test:coverage`.

/*
 * Copyright © 2026 Alexey Gara (alexey.gara@gmail.com). All rights reserved.
 * Project: AG-Frame
 * File: jest.config.cjs
 * Path:
 * Author: alexeygara
 * Last modified: 2026-03-03 16:45
 */

const { createDefaultPreset } = require("ts-jest");

const tsJestTransformCfg = createDefaultPreset({
  tsconfig: { verbatimModuleSyntax: false, esModuleInterop: true }
}).transform;

/** @type {import("jest").Config} **/
module.exports = {

  preset: 'ts-jest',

  testEnvironment: "node",

  roots: ['<rootDir>', '<rootDir>'],

  testMatch: [
    '<rootDir>/**/?(*.)+(spec|test).ts?(x)'
  ],

  collectCoverageFrom: [
    '<rootDir>/init*.ts',
    '!<rootDir>/test/**'
  ],

  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100
    }
  },

  moduleNameMapper: {  },

  transform: {
    ...tsJestTransformCfg,
  },

  reporters: [
    'default',
    'jest-skipped-reporter'
  ],

};
