# Implementation Plan

## Phase 1: Project Setup

- [x] 1. Initialize npm package and configure build tools



  - [x] 1.1 Create package.json with proper metadata, exports, and scripts

    - Set name, version, description, keywords, author, license
    - Configure main, module, types, exports fields
    - Add sideEffects: false for tree-shaking
    - Verify package name uniqueness on npm before finalizing
    - _Requirements: 5.6, 6.4_
  - [x] 1.2 Create tsconfig.json with strict TypeScript configuration


    - Enable declaration, declarationMap, sourceMap
    - Set strict mode options
    - _Requirements: 5.1, 5.5_
  - [x] 1.3 Create tsup.config.ts for building CJS and ESM outputs


    - Configure entry, format, dts, minify, treeshake
    - _Requirements: 5.6, 9.4_

  - [x] 1.4 Set up Vitest and fast-check for testing

    - Create vitest.config.ts with coverage settings
    - Install fast-check for property-based testing
    - _Requirements: 9.3_

  - [x] 1.5 Create ESLint configuration for code quality

    - Configure TypeScript ESLint rules
    - _Requirements: 9.1_

## Phase 2: Core Types and Data





- [x] 2. Implement type definitions and bank data


  - [ ] 2.1 Create src/types.ts with all type definitions
    - Define BankInfo, ValidationResult, FormatOptions, CardInput
    - Export all types


    - _Requirements: 5.1, 5.2, 5.3_
  - [ ] 2.2 Create src/banks.ts with complete Iranian bank data
    - Define IRANIAN_BANKS array with Object.freeze
    - Create BANK_MAP and PREFIX_SET for lookups
    - Include all 31 banks with 35+ prefixes




    - _Requirements: 4.1, 4.4_
  - [ ] 2.3 Write property test for bank data integrity
    - **Property 2: Bank Detection Completeness**


    - Verify all banks have required fields
    - Configure minimum 100 iterations
    - **Validates: Requirements 1.1, 4.4**


## Phase 3: Utility Functions

- [ ] 3. Implement utility functions
  - [x] 3.1 Create src/utils.ts with helper functions


    - Implement extractNumericOnly for input cleaning
    - Implement isValidInput type guard
    - Implement isValidLength for 16-digit check



    - _Requirements: 1.3, 2.5, 7.2, 7.5_

  - [ ] 3.2 Write property test for input cleaning
    - **Property 1: Input Cleaning Consistency**

    - Test that cleaning preserves digits and removes non-digits
    - Include invalid inputs in generators (null, undefined, objects)
    - Configure minimum 100 iterations
    - **Validates: Requirements 1.3, 2.5, 7.5**

  - [ ] 3.3 Write property test for type guard safety
    - **Property 10: Type Guard Safety**
    - Test handling of null, undefined, objects, arrays, NaN
    - Configure minimum 100 iterations

    - **Validates: Requirements 7.1, 7.2, 7.6**

- [ ] 4. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.


## Phase 4: Bank Detection

- [ ] 5. Implement bank detection functions
  - [ ] 5.1 Create src/detector.ts with detection logic
    - Implement detectBank function



    - Implement getBankName, getBankLogo, getBankColor helpers

    - Implement getAllBanks, getBankByName, getBankPrefixes
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 4.1, 4.2, 4.3_

  - [ ] 5.2 Write property test for unknown prefix handling
    - **Property 3: Unknown Prefix Handling**
    - Test that unknown prefixes return undefined
    - Configure minimum 100 iterations


    - **Validates: Requirements 1.4**
  - [ ] 5.3 Write property test for short input handling
    - **Property 4: Short Input Handling**



    - Test inputs with fewer than 6 digits

    - Configure minimum 100 iterations
    - **Validates: Requirements 1.2**
  - [x] 5.4 Write property test for bank lookup consistency

    - **Property 8: Bank Lookup Consistency**
    - Test getBankByName returns correct bank
    - Configure minimum 100 iterations
    - **Validates: Requirements 4.2**

  - [ ] 5.5 Write property test for prefix lookup completeness
    - **Property 9: Prefix Lookup Completeness**
    - Test getBankPrefixes returns valid prefixes
    - Configure minimum 100 iterations
    - **Validates: Requirements 4.3**




## Phase 5: Card Validation


- [x] 6. Implement card validation with Luhn algorithm

  - [ ] 6.1 Create src/validator.ts with validation logic
    - Implement validateLuhn using Luhn algorithm
    - Implement validateCard for comprehensive validation


    - Implement isValidCard helper
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6_
  - [x] 6.2 Write property test for Luhn validation



    - **Property 5: Luhn Validation Correctness**

    - Test valid Luhn numbers return true, invalid return false
    - Configure minimum 100 iterations
    - **Validates: Requirements 2.1, 2.2, 2.4**

- [x] 7. Checkpoint - Ensure all tests pass

  - Ensure all tests pass, ask the user if questions arise.






## Phase 6: Card Formatting




- [-] 8. Implement card formatting functions

  - [ ] 8.1 Create src/formatter.ts with formatting logic
    - Implement formatWithSpaces


    - Implement formatWithDashes
    - Implement formatCard with custom options
    - Implement maskCard for security
    - _Requirements: 3.1, 3.2, 3.3, 3.4_



  - [-] 8.2 Write property test for format round-trip


    - **Property 6: Format Round-Trip**

    - Test that removing separators gives original digits
    - Configure minimum 100 iterations
    - **Validates: Requirements 3.4**

  - [-] 8.3 Write property test for format structure

    - **Property 7: Format Structure**


    - Test that formatting produces correct groups
    - Configure minimum 100 iterations
    - **Validates: Requirements 3.1, 3.2**

## Phase 7: Main Entry Point

- [ ] 9. Create main entry point and exports
  - [ ] 9.1 Create src/index.ts with all exports
    - Export all types
    - Export all functions
    - Export default detectBank
    - _Requirements: 5.1, 5.4_
  - [ ] 9.2 Write unit tests for main exports
    - Test all exports are accessible
    - Test default export works
    - _Requirements: 5.1, 5.4_

- [ ] 10. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Phase 8: Documentation

- [ ] 11. Create comprehensive documentation
  - [ ] 11.1 Create README.md with full documentation (bilingual English/Persian)
    - Add badges (npm version, downloads, build status, coverage)
    - Write installation instructions (npm, yarn, pnpm)
    - Add usage examples for JS and TS (CommonJS and ESM)
    - Document all exported functions with examples
    - Add API reference section
    - Include Persian section after English content
    - _Requirements: 8.1, 8.2, 8.3, 8.4_
  - [ ] 11.2 Create CHANGELOG.md
    - Document initial release features
    - _Requirements: 10.5_
  - [ ] 11.3 Create LICENSE file (MIT)
    - _Requirements: 10.4_
  - [ ] 11.4 Create CONTRIBUTING.md
    - Add contribution guidelines
    - _Requirements: 10.2_

## Phase 9: CI/CD Setup

- [ ] 12. Set up GitHub Actions for CI/CD
  - [ ] 12.1 Create .github/workflows/ci.yml
    - Configure test job for Node 18, 20, 22
    - Add lint, test, build steps
    - Configure publish job for releases
    - _Requirements: 9.1, 9.2, 9.5, 9.6_
  - [ ] 12.2 Create GitHub issue templates
    - Bug report template
    - Feature request template
    - _Requirements: 10.3_

## Phase 10: Final Verification

- [ ] 13. Final build and verification
  - [ ] 13.1 Run full test suite with coverage
    - Verify ≥90% coverage
    - _Requirements: 9.3_
  - [ ] 13.2 Build package and verify outputs
    - Check dist/index.js (CommonJS)
    - Check dist/index.mjs (ES Module)
    - Check dist/index.d.ts (Types)
    - Verify bundle size < 10KB
    - _Requirements: 5.5, 5.6, 6.1, 9.4_
  - [ ] 13.3 Test package locally with npm pack
    - Install in test project
    - Verify imports work in JS and TS
    - _Requirements: 5.4_

- [ ] 14. Final Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
