// Tests ratio, opacity, and percentage operations and their overflow handling.
// Initializes the global helpers. Run with `pnpm test test/init-ratio.test.ts`.

/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-ratio.test.ts
 * Path: test/
 * Author: alexeygara
 * Last modified: 2026-05-15 14:07
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Ratio & Alpha types', () => {

	type TestingType = ratio | alpha | percent | alpha100;

	const nan      = Number.NaN;
	const infMinus = Number.NEGATIVE_INFINITY;
	const infPlus  = Number.POSITIVE_INFINITY;

	beforeEach(() => {
		jest.clearAllMocks();
	});

	const resolveOperateTestResult =
			  <T extends TestingType, O extends TestingType | number, H extends (source:T, operand:O) => T>(
				  testUnit:(source:T, operand:O, handlerOrThrow?:true | H) => T,
				  value:T, operand:O,
				  handlerOrThrow?:true | H,
				  resultOrError?:T | "error",
				  shouldHandled?:true,
				  significantDigitsCount:uintMoreZero = 12 as uintMoreZero
			  ):void => {
				  if(resultOrError === "error") {
					  expect(() => testUnit(value, operand, handlerOrThrow)).toThrow();
				  }
				  else {
					  const result = testUnit(value, operand, handlerOrThrow);
					  if(typeof resultOrError === 'number') {
						  expect(result).toBeCloseTo(resultOrError, significantDigitsCount);
					  }
					  if(handlerOrThrow && handlerOrThrow !== true) {
						  if(shouldHandled) {
							  expect(handlerOrThrow).toHaveBeenCalledWith(value, operand);
						  }
						  else {
							  expect(handlerOrThrow).not.toHaveBeenCalled();
						  }
					  }
				  }
				  expect(testUnit).toHaveBeenCalled();
			  };

	const resolveCastTestResult =
			  <T extends TestingType, H extends (value:number) => T>(
				  testUnit:(value:number, handlerOrThrow?:true | H) => T,
				  value:number,
				  handlerOrThrow?:true | H,
				  resultOrError?:T | "error",
				  shouldHandled?:true,
				  significantDigitsCount:uintMoreZero = 12 as uintMoreZero
			  ):void => {
				  if(resultOrError === "error") {
					  expect(() => testUnit(value, handlerOrThrow)).toThrow();
				  }
				  else {
					  const result = testUnit(value, handlerOrThrow);
					  if(typeof resultOrError === 'number') {
						  expect(result).toBeCloseTo(resultOrError, significantDigitsCount);
					  }
					  if(handlerOrThrow && handlerOrThrow !== true) {
						  if(shouldHandled) {
							  expect(handlerOrThrow).toHaveBeenCalledWith(value);
						  }
						  else {
							  expect(handlerOrThrow).not.toHaveBeenCalled();
						  }
					  }
				  }
				  expect(testUnit).toHaveBeenCalled();
			  };

	describe('\'as\' cast utility', () => {

		type OverflowCallback<T extends TestingType> = (value:number) => T;

		type TestCase<T extends TestingType> = {
			source:number;
			throwOrHandle?:true | OverflowCallback<T>;
			resultOrError?:T | "error";
			shouldHandled?:true;
		}

		const getTestCases = <T extends TestingType>(value:number,
													 lowerLimit:T,
													 upperLimit:T,
													 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
			// extreme value cases: [
			{ source: lowerLimit, resultOrError: lowerLimit },
			{ source: -0, resultOrError: lowerLimit },
			{ source: 0 - 0.1, resultOrError: lowerLimit },
			{ source: 0 - value, resultOrError: lowerLimit },
			{ source: upperLimit + 1, resultOrError: upperLimit },
			{ source: lowerLimit - 1, resultOrError: lowerLimit },
			{ source: upperLimit + 0.1, resultOrError: upperLimit },
			{ source: upperLimit - 0.1, resultOrError: upperLimit - 0.1 as T },
			{ source: lowerLimit - 0.1, resultOrError: lowerLimit },
			{ source: lowerLimit + 0.1, resultOrError: lowerLimit + 0.1 as T },
			{ source: nan, resultOrError: lowerLimit },
			{ source: infPlus, resultOrError: upperLimit },
			{ source: infMinus, resultOrError: lowerLimit },

			{ source: lowerLimit, throwOrHandle: true, resultOrError: lowerLimit },
			{ source: -0, throwOrHandle: true, resultOrError: lowerLimit },
			{ source: 0 - 0.1, throwOrHandle: true, resultOrError: "error" },
			{ source: 0 - value, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit + 1, throwOrHandle: true, resultOrError: "error" },
			{ source: lowerLimit - 1, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit + 0.1, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit - 0.1, throwOrHandle: true, resultOrError: upperLimit - 0.1 as T },
			{ source: lowerLimit - 0.1, throwOrHandle: true, resultOrError: "error" },
			{ source: lowerLimit + 0.1, throwOrHandle: true, resultOrError: lowerLimit + 0.1 as T },
			{ source: nan, throwOrHandle: true, resultOrError: "error" },
			{ source: infPlus, throwOrHandle: true, resultOrError: "error" },
			{ source: infMinus, throwOrHandle: true, resultOrError: "error" },

			{ source: lowerLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
			{ source: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
			{ source: 0 - 0.1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: 0 - value, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit + 1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: lowerLimit - 1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit + 0.1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit - 0.1, throwOrHandle: overflowCallback, resultOrError: upperLimit - 0.1 as T },
			{ source: lowerLimit - 0.1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: lowerLimit + 0.1, throwOrHandle: overflowCallback, resultOrError: lowerLimit + 0.1 as T },
			{ source: nan, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
			// ]

			// regular value cases: [
			{ source: 0.1, resultOrError: 0.1 as T },
			{ source: value, resultOrError: value as T },

			{ source: 0.1, throwOrHandle: true, resultOrError: 0.1 as T },
			{ source: value, throwOrHandle: true, resultOrError: value as T },

			{ source: 0.1, throwOrHandle: overflowCallback, resultOrError: 0.1 as T },
			{ source: value, throwOrHandle: overflowCallback, resultOrError: value as T },
			// ]
		];

		describe('\'ratio\' type testing', () => {

			const overflowCallback:OverflowCallback<ratio> = jest.fn((value:number) => {
				return value as ratio;
			});

			const testCases = getTestCases<ratio>(0.357,
												  0, 1,
												  overflowCallback);

			const testMethod = jest.fn(asRatio);

			it.each(testCases)(`value '$source' should give '$resultOrError'`,
							   ({
									source,
									throwOrHandle,
									resultOrError,
									shouldHandled
								}) => {
								   resolveCastTestResult(testMethod,
														 source,
														 throwOrHandle,
														 resultOrError,
														 shouldHandled);
							   });
		});

		describe('\'alpha\' type testing', () => {

			const overflowCallback:OverflowCallback<alpha> = jest.fn((value:number) => {
				return value as alpha;
			});

			const testCases = getTestCases<alpha>(0.357,
												  0, 1,
												  overflowCallback);

			const testMethod = jest.fn(asAlpha);

			it.each(testCases)(`value '$source' should give '$resultOrError'`,
							   ({
									source,
									throwOrHandle,
									resultOrError,
									shouldHandled
								}) => {
								   resolveCastTestResult(testMethod,
														 source,
														 throwOrHandle,
														 resultOrError,
														 shouldHandled);
							   });
		});

		describe('\'percent\' type testing', () => {

			const overflowCallback:OverflowCallback<percent> = jest.fn((value:number) => {
				return value as percent;
			});

			const testCases = getTestCases<percent>(35.78,
													0, 100,
													overflowCallback);

			const testMethod = jest.fn(asPercent);

			it.each(testCases)(`value '$source' should give '$resultOrError'`,
							   ({
									source,
									throwOrHandle,
									resultOrError,
									shouldHandled
								}) => {
								   resolveCastTestResult(testMethod,
														 source,
														 throwOrHandle,
														 resultOrError,
														 shouldHandled);
							   });
		});

		describe('\'alpha100\' type testing', () => {

			const overflowCallback:OverflowCallback<alpha100> = jest.fn((value:number) => {
				return value as alpha100;
			});

			const testCases = getTestCases<alpha100>(35.78,
													 0, 100,
													 overflowCallback);

			const testMethod = jest.fn(asAlpha100);

			it.each(testCases)(`value '$source' should give '$resultOrError'`,
							   ({
									source,
									throwOrHandle,
									resultOrError,
									shouldHandled
								}) => {
								   resolveCastTestResult(testMethod,
														 source,
														 throwOrHandle,
														 resultOrError,
														 shouldHandled);
							   });
		});
	});

	describe('\'add\' utility method', () => {

		type TestCase<T extends TestingType> = {
			source:T;
			add:T;
			resultOrError:T;
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T):TestCase<T>[] => [
				// extreme value cases: [
				{ source: lowerLimit, add: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, add: lowerLimit, resultOrError: lowerLimit },
				{ source: upperLimit, add: upperLimit, resultOrError: upperLimit },
				{ source: upperLimit, add: lowerLimit, resultOrError: lowerLimit },
				{ source: -0 as T, add: upperLimit, resultOrError: lowerLimit },
				{ source: -0 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, add: -0 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: -0 as T, resultOrError: lowerLimit },
				{ source: -0 as T, add: -0 as T, resultOrError: lowerLimit },

				{ source: 0.357 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.357 as T, add: upperLimit, resultOrError: 0.357 as T },
				{ source: 0.0001 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.0001 as T, add: upperLimit, resultOrError: 0.0001 as T },
				{ source: 0.9999 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.9999 as T, add: upperLimit, resultOrError: 0.9999 as T },
				{ source: 0.4 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.4 as T, add: upperLimit, resultOrError: 0.4 as T },
				{ source: 0.2 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.2 as T, add: upperLimit, resultOrError: 0.2 as T },
				{ source: 0.9 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.9 as T, add: upperLimit, resultOrError: 0.9 as T },
				{ source: 0.5 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.5 as T, add: upperLimit, resultOrError: 0.5 as T },

				{ source: lowerLimit, add: 0.357 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.357 as T, resultOrError: 0.357 as T },
				{ source: lowerLimit, add: 0.0001 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.0001 as T, resultOrError: 0.0001 as T },
				{ source: lowerLimit, add: 0.9999 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.9999 as T, resultOrError: 0.9999 as T },
				{ source: lowerLimit, add: 0.4 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.4 as T, resultOrError: 0.4 as T },
				{ source: lowerLimit, add: 0.2 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.2 as T, resultOrError: 0.2 as T },
				{ source: lowerLimit, add: 0.9 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.9 as T, resultOrError: 0.9 as T },
				{ source: lowerLimit, add: 0.5 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.5 as T, resultOrError: 0.5 as T },
				// ]

				// regular value cases: [
				{ source: 0.357 as T, add: 0.0001 as T, resultOrError: 0.0000357 as T },
				{ source: 0.0001 as T, add: 0.357 as T, resultOrError: 0.0000357 as T },
				{ source: 0.357 as T, add: 0.9999 as T, resultOrError: 0.3569643 as T },
				{ source: 0.9999 as T, add: 0.357 as T, resultOrError: 0.3569643 as T },
				{ source: 0.4 as T, add: 0.2 as T, resultOrError: 0.08 as T },
				{ source: 0.2 as T, add: 0.4 as T, resultOrError: 0.08 as T },
				{ source: 0.9 as T, add: 0.5 as T, resultOrError: 0.45 as T },
				{ source: 0.5 as T, add: 0.9 as T, resultOrError: 0.45 as T },
				// ]
			];

			describe('\'ratio\' type testing', () => {

				const testCases = getTestCases<ratio>(0, 1);

				const testMethod = jest.fn(addRatio);

				it.each(testCases)(`value '$source' add '$add' should give '$resultOrError'`,
								   ({
										source,
										add,
										resultOrError
									}) => {
									   resolveOperateTestResult(testMethod,
																source,
																add,
																void 0,
																resultOrError);
								   });
			});

			describe('\'alpha\' type testing', () => {

				const testCases = getTestCases<alpha>(0, 1);

				const testMethod = jest.fn(addAlpha);

				it.each(testCases)(`value '$source' add '$add' should give '$resultOrError'`,
								   ({
										source,
										add,
										resultOrError
									}) => {
									   resolveOperateTestResult(testMethod,
																source,
																add,
																void 0,
																resultOrError);
								   });
			});
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T):TestCase<T>[] => [
				// extreme value cases: [
				{ source: lowerLimit, add: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, add: lowerLimit, resultOrError: lowerLimit },
				{ source: upperLimit, add: upperLimit, resultOrError: upperLimit },
				{ source: upperLimit, add: lowerLimit, resultOrError: lowerLimit },
				{ source: -0 as T, add: upperLimit, resultOrError: lowerLimit },
				{ source: -0 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, add: -0 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: -0 as T, resultOrError: lowerLimit },
				{ source: -0 as T, add: -0 as T, resultOrError: lowerLimit },

				{ source: 35 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 35.7 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.357 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 35 as T, add: upperLimit, resultOrError: 35 as T },
				{ source: 35.7 as T, add: upperLimit, resultOrError: 35.7 as T },
				{ source: 0.357 as T, add: upperLimit, resultOrError: 0.357 as T },
				{ source: 0.0001 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.9999 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 99.9999 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.4 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.2 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.9 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.5 as T, add: lowerLimit, resultOrError: lowerLimit },
				{ source: 0.0001 as T, add: upperLimit, resultOrError: 0.0001 as T },
				{ source: 0.9999 as T, add: upperLimit, resultOrError: 0.9999 as T },
				{ source: 99.9999 as T, add: upperLimit, resultOrError: 99.9999 as T },
				{ source: 0.4 as T, add: upperLimit, resultOrError: 0.4 as T },
				{ source: 0.2 as T, add: upperLimit, resultOrError: 0.2 as T },
				{ source: 0.9 as T, add: upperLimit, resultOrError: 0.9 as T },
				{ source: 0.5 as T, add: upperLimit, resultOrError: 0.5 as T },

				{ source: lowerLimit, add: 35 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 35 as T, resultOrError: 35 as T },
				{ source: lowerLimit, add: 35.7 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 35.7 as T, resultOrError: 35.7 as T },
				{ source: lowerLimit, add: 0.357 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.357 as T, resultOrError: 0.357 as T },
				{ source: lowerLimit, add: 0.0001 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.0001 as T, resultOrError: 0.0001 as T },
				{ source: lowerLimit, add: 99.9999 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 99.9999 as T, resultOrError: 99.9999 as T },
				{ source: lowerLimit, add: 0.9999 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.9999 as T, resultOrError: 0.9999 as T },
				{ source: lowerLimit, add: 0.4 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.4 as T, resultOrError: 0.4 as T },
				{ source: lowerLimit, add: 0.2 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.2 as T, resultOrError: 0.2 as T },
				{ source: lowerLimit, add: 0.9 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.9 as T, resultOrError: 0.9 as T },
				{ source: lowerLimit, add: 0.5 as T, resultOrError: lowerLimit },
				{ source: upperLimit, add: 0.5 as T, resultOrError: 0.5 as T },
				// ]

				// regular value cases: [
				{ source: 35 as T, add: 10 as T, resultOrError: 3.5 as T },
				{ source: 35.7 as T, add: 10.001 as T, resultOrError: 3.570357 as T },
				{ source: 0.357 as T, add: 0.0001 as T, resultOrError: 0.0000357 as T },
				{ source: 0.0001 as T, add: 0.357 as T, resultOrError: 0.0000357 as T },
				{ source: 35 as T, add: 90 as T, resultOrError: 31.5 as T },
				{ source: 35.7 as T, add: 90.999 as T, resultOrError: 32.486643 as T },
				{ source: 0.357 as T, add: 0.9999 as T, resultOrError: 0.003569643 as T },
				{ source: 0.9999 as T, add: 0.357 as T, resultOrError: 0.003569643 as T },
				{ source: 0.4 as T, add: 0.2 as T, resultOrError: 0.0008 as T },
				{ source: 0.2 as T, add: 0.4 as T, resultOrError: 0.0008 as T },
				{ source: 0.9 as T, add: 0.5 as T, resultOrError: 0.0045 as T },
				{ source: 0.5 as T, add: 0.9 as T, resultOrError: 0.0045 as T },
				// ]
			];

			describe('\'percent\' type testing', () => {

				const testCases = getTestCases<percent>(0, 100);

				const testMethod = jest.fn(addPercent);

				it.each(testCases)(`value '$source' add '$add' should give '$resultOrError'`,
								   ({
										source,
										add,
										resultOrError
									}) => {
									   resolveOperateTestResult(testMethod,
																source,
																add,
																void 0,
																resultOrError,
																void 0,
																4);
								   });
			});

			describe('\'alpha100\' type testing', () => {

				const testCases = getTestCases<alpha100>(0, 100);

				const testMethod = jest.fn(addAlpha100);

				it.each(testCases)(`value '$source' add '$add' should give '$resultOrError'`,
								   ({
										source,
										add,
										resultOrError
									}) => {
									   resolveOperateTestResult(testMethod,
																source,
																add,
																void 0,
																resultOrError,
																void 0,
																4);
								   });
			});
		}
	});

	describe('\'remove\' utility method', () => {

		type OverflowCallback<T extends TestingType> = (source:T, remove:T) => T;

		type TestCase<T extends TestingType> = {
			source:T;
			remove:T;
			throwOrHandle?:true | OverflowCallback<T>;
			resultOrError?:T | "error";
			shouldHandled?:true;
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T,
														 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
				// extreme value cases: [
				{ source: lowerLimit, remove: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, resultOrError: lowerLimit },
				{ source: upperLimit, remove: upperLimit, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, resultOrError: upperLimit },
				{ source: -0 as T, remove: lowerLimit, resultOrError: lowerLimit },
				{ source: -0 as T, remove: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, resultOrError: lowerLimit },
				{ source: upperLimit, remove: -0 as T, resultOrError: upperLimit },
				{ source: 0.357 as T, remove: lowerLimit, resultOrError: upperLimit },
				{ source: 0.564 as T, remove: 0.357 as T, resultOrError: upperLimit },

				{ source: lowerLimit, remove: upperLimit, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, remove: upperLimit, throwOrHandle: true, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: -0 as T, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: -0 as T, remove: upperLimit, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, remove: -0 as T, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.357 as T, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.564 as T, remove: 0.357 as T, throwOrHandle: true, resultOrError: "error" },

				{ source: lowerLimit, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: -0 as T, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: -0 as T, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, remove: -0 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.357 as T, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.564 as T, remove: 0.357 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				// ]

				// regular value cases: [
				{ source: 0.357 as T, remove: 0.357 as T, resultOrError: 1.0 as T },
				{ source: 0.564 as T, remove: 0.564 as T, resultOrError: 1.0 as T },
				{ source: 0.35 as T, remove: 0.56 as T, resultOrError: 0.625 as T },
				{ source: 0.357 as T, remove: 0.564 as T, resultOrError: 0.63297872 as T },

				{ source: 0.357 as T, remove: 0.357 as T, throwOrHandle: true, resultOrError: 1.0 as T },
				{ source: 0.564 as T, remove: 0.564 as T, throwOrHandle: true, resultOrError: 1.0 as T },
				{ source: 0.35 as T, remove: 0.56 as T, throwOrHandle: true, resultOrError: 0.625 as T },
				{ source: 0.357 as T, remove: 0.564 as T, throwOrHandle: true, resultOrError: 0.63297872 as T },

				{ source: 0.357 as T, remove: 0.357 as T, throwOrHandle: overflowCallback, resultOrError: 1.0 as T },
				{ source: 0.564 as T, remove: 0.564 as T, throwOrHandle: overflowCallback, resultOrError: 1.0 as T },
				{ source: 0.35 as T, remove: 0.56 as T, throwOrHandle: overflowCallback, resultOrError: 0.625 as T },
				{
					source:        0.357 as T, remove: 0.564 as T, throwOrHandle: overflowCallback,
					resultOrError: 0.63297872 as T
				},
				// ]
			];

			describe('\'ratio\' type testing', () => {

				const overflowHandler:OverflowCallback<ratio> = jest.fn((source:ratio, remove:ratio):ratio => {
					return source / remove as ratio;
				});

				const testCases = getTestCases<ratio>(0, 1,
													  overflowHandler);

				const testMethod = jest.fn(removeRatio);

				it.each(testCases)(
					`value '$source' remove '$remove' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, remove,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, remove,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled,
												 8);
					});
			});

			describe('\'alpha\' type testing', () => {

				const overflowHandler:OverflowCallback<alpha> = jest.fn((source:alpha, remove:alpha):alpha => {
					return source / remove as alpha;
				});

				const testCases = getTestCases<alpha>(0, 1,
													  overflowHandler);

				const testMethod = jest.fn(removeAlpha);

				it.each(testCases)(
					`value '$source' remove '$remove' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, remove,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, remove,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled,
												 8);
					});
			});
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T,
														 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
				// extreme value cases: [
				{ source: lowerLimit, remove: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, resultOrError: lowerLimit },
				{ source: upperLimit, remove: upperLimit, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, resultOrError: upperLimit },
				{ source: -0 as T, remove: lowerLimit, resultOrError: lowerLimit },
				{ source: -0 as T, remove: upperLimit, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, resultOrError: lowerLimit },
				{ source: upperLimit, remove: -0 as T, resultOrError: upperLimit },
				{ source: 0.357 as T, remove: lowerLimit, resultOrError: upperLimit },
				{ source: 0.564 as T, remove: 0.357 as T, resultOrError: upperLimit },

				{ source: lowerLimit, remove: upperLimit, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, remove: upperLimit, throwOrHandle: true, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: -0 as T, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: -0 as T, remove: upperLimit, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, remove: -0 as T, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.357 as T, remove: lowerLimit, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.564 as T, remove: 0.357 as T, throwOrHandle: true, resultOrError: "error" },

				{ source: lowerLimit, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: upperLimit },
				{ source: upperLimit, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: -0 as T, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: -0 as T, remove: upperLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, remove: -0 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, remove: -0 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.357 as T, remove: lowerLimit, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.564 as T, remove: 0.357 as T, throwOrHandle: overflowCallback, shouldHandled: true },
				// ]

				// regular value cases: [
				{ source: 35 as T, remove: 35 as T, resultOrError: 100 as T },
				{ source: 0.357 as T, remove: 0.357 as T, resultOrError: 100.0 as T },
				{ source: 56 as T, remove: 56 as T, resultOrError: 100 as T },
				{ source: 0.564 as T, remove: 0.564 as T, resultOrError: 100.0 as T },
				{ source: 35 as T, remove: 56 as T, resultOrError: 62.5 as T },
				{ source: 0.35 as T, remove: 0.56 as T, resultOrError: 62.5 as T },
				{ source: 0.357 as T, remove: 0.564 as T, resultOrError: 63.297872 as T },

				{ source: 35 as T, remove: 35 as T, resultOrError: 100 as T, throwOrHandle: true },
				{ source: 0.357 as T, remove: 0.357 as T, resultOrError: 100.0 as T, throwOrHandle: true },
				{ source: 56 as T, remove: 56 as T, resultOrError: 100 as T, throwOrHandle: true },
				{ source: 0.564 as T, remove: 0.564 as T, resultOrError: 100.0 as T, throwOrHandle: true },
				{ source: 35 as T, remove: 56 as T, resultOrError: 62.5 as T, throwOrHandle: true },
				{ source: 0.35 as T, remove: 0.56 as T, resultOrError: 62.5 as T, throwOrHandle: true },
				{ source: 0.357 as T, remove: 0.564 as T, resultOrError: 63.297872 as T, throwOrHandle: true },

				{ source: 35 as T, remove: 35 as T, resultOrError: 100 as T, throwOrHandle: overflowCallback },
				{ source: 0.357 as T, remove: 0.357 as T, resultOrError: 100.0 as T, throwOrHandle: overflowCallback },
				{ source: 56 as T, remove: 56 as T, resultOrError: 100 as T, throwOrHandle: overflowCallback },
				{ source: 0.564 as T, remove: 0.564 as T, resultOrError: 100.0 as T, throwOrHandle: overflowCallback },
				{ source: 35 as T, remove: 56 as T, resultOrError: 62.5 as T, throwOrHandle: overflowCallback },
				{ source: 0.35 as T, remove: 0.56 as T, resultOrError: 62.5 as T, throwOrHandle: overflowCallback },
				{
					source:        0.357 as T, remove: 0.564 as T, resultOrError: 63.297872 as T,
					throwOrHandle: overflowCallback
				},
				// ]
			];

			describe('\'percent\' type testing', () => {

				const overflowHandler:OverflowCallback<percent> = jest.fn((source:percent, remove:percent):percent => {
					return source / remove as percent;
				});

				const testCases = getTestCases<percent>(0, 100,
														overflowHandler);

				const testMethod = jest.fn(removePercent);

				it.each(testCases)(
					`value '$source' remove '$remove' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, remove,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, remove,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled,
												 6);
					});
			});

			describe('\'alpha100\' type testing', () => {

				const overflowHandler:OverflowCallback<alpha100> = jest.fn(
					(source:alpha100, remove:alpha100):alpha100 => {
						return source / remove as alpha100;
					});

				const testCases = getTestCases<alpha100>(0, 100,
														 overflowHandler);

				const testMethod = jest.fn(removeAlpha100);

				it.each(testCases)(
					`value '$source' remove '$remove' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, remove,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, remove,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled,
												 6);
					});
			});
		}
	});

	describe('\'multiply\' utility method', () => {

		type OverflowCallback<T extends TestingType> = (source:T, multiplier:number) => T;

		type TestCase<T extends TestingType> = {
			source:T;
			multiplier:number;
			throwOrHandle?:true | OverflowCallback<T>;
			resultOrError?:T | "error";
			shouldHandled?:true;
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T,
														 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
				// extreme value cases: [
				{ source: -0 as T, multiplier: 1, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: infPlus, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: 1, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: 1.1, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: nan, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: infPlus, resultOrError: upperLimit },
				{ source: 0.35 as T, multiplier: -0, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: nan, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: infPlus, resultOrError: upperLimit },

				{ source: -0 as T, multiplier: 1, throwOrHandle: true, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, throwOrHandle: true, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: lowerLimit, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: lowerLimit, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: 1, throwOrHandle: true, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: 1.1, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },

				{ source: -0 as T, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: lowerLimit, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: lowerLimit, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: 1.1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				// ]

				// regular value cases: [
				{ source: 0.35 as T, multiplier: 0, resultOrError: 0 as T },
				{ source: 0.35 as T, multiplier: 1, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: 1.1, resultOrError: 0.385 as T },
				{ source: 0.35 as T, multiplier: 0.56, resultOrError: 0.196 as T },
				{ source: 0.35 as T, multiplier: 0.35, resultOrError: 0.1225 as T },
				{ source: 0.56 as T, multiplier: 0.56, resultOrError: 0.3136 as T },
				{ source: 0.56 as T, multiplier: 0.35, resultOrError: 0.196 as T },

				{ source: 0.35 as T, multiplier: 0, throwOrHandle: true, resultOrError: 0 as T },
				{ source: 0.35 as T, multiplier: 1, throwOrHandle: true, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: 1.1, throwOrHandle: true, resultOrError: 0.385 as T },
				{ source: 0.35 as T, multiplier: 0.56, throwOrHandle: true, resultOrError: 0.196 as T },
				{ source: 0.35 as T, multiplier: 0.35, throwOrHandle: true, resultOrError: 0.1225 as T },
				{ source: 0.56 as T, multiplier: 0.56, throwOrHandle: true, resultOrError: 0.3136 as T },
				{ source: 0.56 as T, multiplier: 0.35, throwOrHandle: true, resultOrError: 0.196 as T },

				{ source: 0.35 as T, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: 0 as T },
				{ source: 0.35 as T, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: 1.1, throwOrHandle: overflowCallback, resultOrError: 0.385 as T },
				{ source: 0.35 as T, multiplier: 0.56, throwOrHandle: overflowCallback, resultOrError: 0.196 as T },
				{ source: 0.35 as T, multiplier: 0.35, throwOrHandle: overflowCallback, resultOrError: 0.1225 as T },
				{ source: 0.56 as T, multiplier: 0.56, throwOrHandle: overflowCallback, resultOrError: 0.3136 as T },
				{ source: 0.56 as T, multiplier: 0.35, throwOrHandle: overflowCallback, resultOrError: 0.196 as T },
				// ]
			];

			describe('\'ratio\' type testing', () => {

				const overflowHandler:OverflowCallback<ratio> = jest.fn((source:ratio, multiplier:number):ratio => {
					return source * multiplier as ratio;
				});

				const testCases = getTestCases<ratio>(0, 1,
													  overflowHandler);

				const testMethod = jest.fn(multiplyRatio);

				it.each(testCases)(
					`value '$source' multiply '$multiplier' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, multiplier,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, multiplier,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled);
					});
			});

			describe('\'alpha\' type testing', () => {

				const overflowHandler:OverflowCallback<alpha> = jest.fn((source:alpha, multiplier:number):alpha => {
					return source * multiplier as alpha;
				});

				const testCases = getTestCases<alpha>(0, 1,
													  overflowHandler);

				const testMethod = jest.fn(multiplyAlpha);

				it.each(testCases)(
					`value '$source' multiply '$multiplier' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, multiplier,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, multiplier,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled);
					});
			});
		}

		{
			const getTestCases = <T extends TestingType>(lowerLimit:T,
														 upperLimit:T,
														 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
				// extreme value cases: [
				{ source: -0 as T, multiplier: 1, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: infPlus, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: 1, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: 1.1, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: nan, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: infPlus, resultOrError: upperLimit },
				{ source: 0.35 as T, multiplier: -0, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: nan, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: infPlus, resultOrError: upperLimit },
				{ source: 35 as T, multiplier: -0, resultOrError: lowerLimit },
				{ source: 35 as T, multiplier: -1, resultOrError: lowerLimit },
				{ source: 35 as T, multiplier: nan, resultOrError: 35 as T },
				{ source: 35 as T, multiplier: infMinus, resultOrError: lowerLimit },
				{ source: 35 as T, multiplier: infPlus, resultOrError: upperLimit },

				{ source: -0 as T, multiplier: 1, throwOrHandle: true, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, throwOrHandle: true, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: lowerLimit, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: lowerLimit, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: 1, throwOrHandle: true, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: 1.1, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: upperLimit, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: 0.35 as T, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },
				{ source: 35 as T, multiplier: -0, throwOrHandle: true, resultOrError: lowerLimit },
				{ source: 35 as T, multiplier: -1, throwOrHandle: true, resultOrError: "error" },
				{ source: 35 as T, multiplier: nan, throwOrHandle: true, resultOrError: "error" },
				{ source: 35 as T, multiplier: infMinus, throwOrHandle: true, resultOrError: "error" },
				{ source: 35 as T, multiplier: infPlus, throwOrHandle: true, resultOrError: "error" },

				{ source: -0 as T, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: 0 as T },
				{ source: -0 as T, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: 0 as T },
				{ source: lowerLimit, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: -1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: 1.1, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: lowerLimit, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: lowerLimit, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: lowerLimit, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: 1, throwOrHandle: overflowCallback, resultOrError: upperLimit },
				{ source: upperLimit, multiplier: 0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: upperLimit, multiplier: -1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: 1.1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: upperLimit, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: 0.35 as T, multiplier: -1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 0.35 as T, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 35 as T, multiplier: -0, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
				{ source: 35 as T, multiplier: -1, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 35 as T, multiplier: nan, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 35 as T, multiplier: infMinus, throwOrHandle: overflowCallback, shouldHandled: true },
				{ source: 35 as T, multiplier: infPlus, throwOrHandle: overflowCallback, shouldHandled: true },
				// ]

				// regular value cases: [
				{ source: 0.35 as T, multiplier: 0, resultOrError: 0 as T },
				{ source: 0.35 as T, multiplier: 1, resultOrError: 0.35 as T },
				{ source: 0.35 as T, multiplier: 0.56, resultOrError: 0.196 as T },
				{ source: 0.35 as T, multiplier: 0.35, resultOrError: 0.1225 as T },
				{ source: 0.56 as T, multiplier: 0.56, resultOrError: 0.3136 as T },
				{ source: 0.56 as T, multiplier: 0.35, resultOrError: 0.196 as T },
				{ source: 35 as T, multiplier: 0, resultOrError: 0 as T },
				{ source: 35 as T, multiplier: 1, resultOrError: 35 as T },
				{ source: 35 as T, multiplier: 0.56, resultOrError: 19.6 as T },
				{ source: 35 as T, multiplier: 0.35, resultOrError: 12.25 as T },
				{ source: 56 as T, multiplier: 0.56, resultOrError: 31.36 as T },
				{ source: 56 as T, multiplier: 0.35, resultOrError: 19.6 as T },
				{ source: 0.35 as T, multiplier: 1.1, resultOrError: 0.385 as T },
				{ source: 35 as T, multiplier: 1.1, resultOrError: 38.5 as T },

				{ source: 0.35 as T, multiplier: 0, resultOrError: 0 as T, throwOrHandle: true },
				{ source: 0.35 as T, multiplier: 1, resultOrError: 0.35 as T, throwOrHandle: true },
				{ source: 0.35 as T, multiplier: 0.56, resultOrError: 0.196 as T, throwOrHandle: true },
				{ source: 0.35 as T, multiplier: 0.35, resultOrError: 0.1225 as T, throwOrHandle: true },
				{ source: 0.56 as T, multiplier: 0.56, resultOrError: 0.3136 as T, throwOrHandle: true },
				{ source: 0.56 as T, multiplier: 0.35, resultOrError: 0.196 as T, throwOrHandle: true },
				{ source: 35 as T, multiplier: 0, resultOrError: 0 as T, throwOrHandle: true },
				{ source: 35 as T, multiplier: 1, resultOrError: 35 as T, throwOrHandle: true },
				{ source: 35 as T, multiplier: 0.56, resultOrError: 19.6 as T, throwOrHandle: true },
				{ source: 35 as T, multiplier: 0.35, resultOrError: 12.25 as T, throwOrHandle: true },
				{ source: 56 as T, multiplier: 0.56, resultOrError: 31.36 as T, throwOrHandle: true },
				{ source: 56 as T, multiplier: 0.35, resultOrError: 19.6 as T, throwOrHandle: true },
				{ source: 0.35 as T, multiplier: 1.1, throwOrHandle: true, resultOrError: 0.385 as T },
				{ source: 35 as T, multiplier: 1.1, throwOrHandle: true, resultOrError: 38.5 as T },

				{ source: 0.35 as T, multiplier: 0, resultOrError: 0 as T, throwOrHandle: overflowCallback },
				{ source: 0.35 as T, multiplier: 1, resultOrError: 0.35 as T, throwOrHandle: overflowCallback },
				{ source: 0.35 as T, multiplier: 0.56, resultOrError: 0.196 as T, throwOrHandle: overflowCallback },
				{ source: 0.35 as T, multiplier: 0.35, resultOrError: 0.1225 as T, throwOrHandle: overflowCallback },
				{ source: 0.56 as T, multiplier: 0.56, resultOrError: 0.3136 as T, throwOrHandle: overflowCallback },
				{ source: 0.56 as T, multiplier: 0.35, resultOrError: 0.196 as T, throwOrHandle: overflowCallback },
				{ source: 35 as T, multiplier: 0, resultOrError: 0 as T, throwOrHandle: overflowCallback },
				{ source: 35 as T, multiplier: 1, resultOrError: 35 as T, throwOrHandle: overflowCallback },
				{ source: 35 as T, multiplier: 0.56, resultOrError: 19.6 as T, throwOrHandle: overflowCallback },
				{ source: 35 as T, multiplier: 0.35, resultOrError: 12.25 as T, throwOrHandle: overflowCallback },
				{ source: 56 as T, multiplier: 0.56, resultOrError: 31.36 as T, throwOrHandle: overflowCallback },
				{ source: 56 as T, multiplier: 0.35, resultOrError: 19.6 as T, throwOrHandle: overflowCallback },
				{ source: 0.35 as T, multiplier: 1.1, throwOrHandle: overflowCallback, resultOrError: 0.385 as T },
				{ source: 35 as T, multiplier: 1.1, throwOrHandle: overflowCallback, resultOrError: 38.5 as T },
				// ]
			];

			describe('\'percent\' type testing', () => {

				const overflowHandler:OverflowCallback<percent> = jest.fn(
					(source:percent, multiplier:number):percent => {
						return source * multiplier as percent;
					});

				const testCases = getTestCases<percent>(0, 100,
														overflowHandler);

				const testMethod = jest.fn(multiplyPercent);

				it.each(testCases)(
					`value '$source' multiply '$multiplier' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, multiplier,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, multiplier,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled);
					});
			});

			describe('\'alpha100\' type testing', () => {

				const overflowHandler:OverflowCallback<alpha100> = jest.fn(
					(source:alpha100, multiplier:number):alpha100 => {
						return source * multiplier as alpha100;
					});

				const testCases = getTestCases<alpha100>(0, 100,
														 overflowHandler);

				const testMethod = jest.fn(multiplyAlpha100);

				it.each(testCases)(
					`value '$source' multiply '$multiplier' must give '$resultOrError' (handle-or-throw:'$throwOrHandle')`,
					({
						 source, multiplier,
						 throwOrHandle,
						 resultOrError,
						 shouldHandled
					 }) => {
						resolveOperateTestResult(testMethod,
												 source, multiplier,
												 throwOrHandle,
												 resultOrError,
												 shouldHandled);
					});
			});
		}
	});

	describe('\'plus\' utility method', () => {

		type OverflowCallback<T extends TestingType> = (value:T, increment:T) => T;

		type TestCase<T extends TestingType> = {
			source:T;
			increment:T;
			throwOrHandle?:true | OverflowCallback<T>;
			resultOrError?:T | "error";
			shouldHandled?:true;
		}

		const getTestCases = <T extends TestingType>(lowerLimit:T,
													 upperLimit:T,
													 value1:T, value2:T,
													 result12:T,
													 value3:T, value4:T,
													 result34:T,
													 overflowCallback:OverflowCallback<T>):TestCase<T>[] => [
			// extreme value cases: [
			{ source: lowerLimit, increment: lowerLimit, resultOrError: lowerLimit },
			{ source: lowerLimit, increment: upperLimit, resultOrError: upperLimit },
			{ source: upperLimit, increment: upperLimit, resultOrError: upperLimit },
			{ source: upperLimit, increment: lowerLimit, resultOrError: upperLimit },
			{ source: lowerLimit, increment: lowerLimit, throwOrHandle: true, resultOrError: lowerLimit },
			{ source: lowerLimit, increment: upperLimit, throwOrHandle: true, resultOrError: upperLimit },
			{ source: upperLimit, increment: upperLimit, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit, increment: lowerLimit, throwOrHandle: true, resultOrError: upperLimit },
			{ source: lowerLimit, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: lowerLimit },
			{ source: lowerLimit, increment: upperLimit, throwOrHandle: overflowCallback, resultOrError: upperLimit },
			{ source: upperLimit, increment: upperLimit, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: upperLimit },

			{ source: value1, increment: lowerLimit, resultOrError: value1 },
			{ source: value2, increment: lowerLimit, resultOrError: value2 },
			{ source: value1, increment: upperLimit, resultOrError: upperLimit },
			{ source: value2, increment: upperLimit, resultOrError: upperLimit },
			{ source: value1, increment: lowerLimit, throwOrHandle: true, resultOrError: value1 },
			{ source: value2, increment: lowerLimit, throwOrHandle: true, resultOrError: value2 },
			{ source: value1, increment: upperLimit, throwOrHandle: true, resultOrError: "error" },
			{ source: value2, increment: upperLimit, throwOrHandle: true, resultOrError: "error" },
			{ source: value1, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: value1 },
			{ source: value2, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: value2 },
			{ source: value1, increment: upperLimit, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: value2, increment: upperLimit, throwOrHandle: overflowCallback, shouldHandled: true },

			{ source: value3, increment: lowerLimit, resultOrError: value3 },
			{ source: value4, increment: lowerLimit, resultOrError: value4 },
			{ source: value3, increment: upperLimit, resultOrError: upperLimit },
			{ source: value4, increment: upperLimit, resultOrError: upperLimit },
			{ source: value3, increment: lowerLimit, throwOrHandle: true, resultOrError: value3 },
			{ source: value4, increment: lowerLimit, throwOrHandle: true, resultOrError: value4 },
			{ source: value3, increment: upperLimit, throwOrHandle: true, resultOrError: "error" },
			{ source: value4, increment: upperLimit, throwOrHandle: true, resultOrError: "error" },
			{ source: value3, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: value3 },
			{ source: value4, increment: lowerLimit, throwOrHandle: overflowCallback, resultOrError: value4 },
			{ source: value3, increment: upperLimit, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: value4, increment: upperLimit, throwOrHandle: overflowCallback, shouldHandled: true },

			{ source: lowerLimit, increment: value1, resultOrError: value1 },
			{ source: lowerLimit, increment: value2, resultOrError: value2 },
			{ source: upperLimit, increment: value1, resultOrError: upperLimit },
			{ source: upperLimit, increment: value2, resultOrError: upperLimit },
			{ source: lowerLimit, increment: value1, throwOrHandle: true, resultOrError: value1 },
			{ source: lowerLimit, increment: value2, throwOrHandle: true, resultOrError: value2 },
			{ source: upperLimit, increment: value1, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit, increment: value2, throwOrHandle: true, resultOrError: "error" },
			{ source: lowerLimit, increment: value1, throwOrHandle: overflowCallback, resultOrError: value1 },
			{ source: lowerLimit, increment: value2, throwOrHandle: overflowCallback, resultOrError: value2 },
			{ source: upperLimit, increment: value1, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit, increment: value2, throwOrHandle: overflowCallback, shouldHandled: true },

			{ source: lowerLimit, increment: value3, resultOrError: value3 },
			{ source: lowerLimit, increment: value4, resultOrError: value4 },
			{ source: upperLimit, increment: value3, resultOrError: upperLimit },
			{ source: upperLimit, increment: value4, resultOrError: upperLimit },
			{ source: lowerLimit, increment: value3, throwOrHandle: true, resultOrError: value3 },
			{ source: lowerLimit, increment: value4, throwOrHandle: true, resultOrError: value4 },
			{ source: upperLimit, increment: value3, throwOrHandle: true, resultOrError: "error" },
			{ source: upperLimit, increment: value4, throwOrHandle: true, resultOrError: "error" },
			{ source: lowerLimit, increment: value3, throwOrHandle: overflowCallback, resultOrError: value3 },
			{ source: lowerLimit, increment: value4, throwOrHandle: overflowCallback, resultOrError: value4 },
			{ source: upperLimit, increment: value3, throwOrHandle: overflowCallback, shouldHandled: true },
			{ source: upperLimit, increment: value4, throwOrHandle: overflowCallback, shouldHandled: true },
			// ]

			// regular value cases: [
			{ source: value1, increment: value2, resultOrError: result12 },
			{ source: value2, increment: value1, resultOrError: result12 },
			{ source: value1, increment: value2, throwOrHandle: true, resultOrError: result12 },
			{ source: value2, increment: value1, throwOrHandle: true, resultOrError: result12 },
			{ source: value1, increment: value2, throwOrHandle: overflowCallback, resultOrError: result12 },
			{ source: value2, increment: value1, throwOrHandle: overflowCallback, resultOrError: result12 },

			{ source: value3, increment: value4, resultOrError: result34 },
			{ source: value4, increment: value3, resultOrError: result34 },
			{ source: value3, increment: value4, throwOrHandle: true, resultOrError: result34 },
			{ source: value4, increment: value3, throwOrHandle: true, resultOrError: result34 },
			{ source: value3, increment: value4, throwOrHandle: overflowCallback, resultOrError: result34 },
			{ source: value4, increment: value3, throwOrHandle: overflowCallback, resultOrError: result34 },
			// ]
		];

		describe('\'alpha\' type testing', () => {

			const overflowCallback:OverflowCallback<alpha> = jest.fn((value:alpha, increment:alpha) => {
				return value + increment as alpha;
			});

			const testCases:TestCase<alpha>[] = [
				...getTestCases(0, 1,
											 0.35 as alpha, 0.56 as alpha,
											 0.91 as alpha,
											 0.99 as alpha, 0.01 as alpha,
											 1 as alpha,
											 overflowCallback),
				{ source: -0.5 as alpha, increment: 0.1 as alpha, resultOrError: 0 },
				{ source: -0.5 as alpha, increment: 0.1 as alpha, throwOrHandle: true, resultOrError: 'error' },
				{ source: -0.5 as alpha, increment: 0.1 as alpha, throwOrHandle: overflowCallback, shouldHandled: true },
			];

			const testMethod = jest.fn(plusAlpha);

			test.each(testCases)(
				`value '$source' plus '$increment' must give '$resultOrError' (throw-or-handle:'$throwOrHandle')`,
				({
					 source, increment,
					 throwOrHandle,
					 resultOrError,
					 shouldHandled
				 }) => {
					resolveOperateTestResult(testMethod,
											 source, increment,
											 throwOrHandle,
											 resultOrError,
											 shouldHandled);
				});
		});

		describe('\'percent\' type testing', () => {

			const overflowCallback:OverflowCallback<percent> = jest.fn((value:percent, increment:percent) => {
				return value + increment as percent;
			});

			const testCases:TestCase<percent>[] = [
				...getTestCases(0, 100,
												 35 as percent, 56 as percent,
												 91 as percent,
												 99.9 as percent, 0.1 as percent,
												 100.0 as percent,
												 overflowCallback),
				{ source: -10 as percent, increment: 1 as percent, resultOrError: 0 },
				{ source: -10 as percent, increment: 1 as percent, throwOrHandle: true, resultOrError: 'error' },
			{ source: -10 as percent, increment: 1 as percent, throwOrHandle: overflowCallback, shouldHandled: true },
		];

			const testMethod = jest.fn(plusPercent);

			test.each(testCases)(
				`value '$source' plus '$increment' must give '$resultOrError' (throw-or-handle:'$throwOrHandle')`,
				({
					 source, increment,
					 throwOrHandle,
					 resultOrError,
					 shouldHandled
				 }) => {
					resolveOperateTestResult(testMethod,
											 source, increment,
											 throwOrHandle,
											 resultOrError,
											 shouldHandled);
				});
		});

		describe('\'alpha100\' type testing', () => {

			const overflowCallback:OverflowCallback<alpha100> = jest.fn((value:alpha100, increment:alpha100) => {
				return value + increment as alpha100;
			});

			const testCases:TestCase<alpha100>[] = [
				...getTestCases(0, 100,
												 35 as alpha100, 56 as alpha100,
												 91 as alpha100,
												 99.9 as alpha100, 0.1 as alpha100,
												 100.0 as alpha100,
												 overflowCallback),
				{ source: -10 as alpha100, increment: 1 as alpha100, resultOrError: 0 },
				{ source: -10 as alpha100, increment: 1 as alpha100, throwOrHandle: true, resultOrError: 'error' },
				{ source: -10 as alpha100, increment: 1 as alpha100, throwOrHandle: overflowCallback, shouldHandled: true },
		];

			const testMethod = jest.fn(plusAlpha100);

			test.each(testCases)(
				`value '$source' plus '$increment' must give '$resultOrError' (throw-or-handle:'$throwOrHandle')`,
				({
					 source, increment,
					 throwOrHandle,
					 resultOrError,
					 shouldHandled
				 }) => {
					resolveOperateTestResult(testMethod,
											 source, increment,
											 throwOrHandle,
											 resultOrError,
											 shouldHandled);
				});
		});

		describe('\'minus\' utility method', () => {

			describe('\'alpha\' type testing', () => {

					const overflowCallback:OverflowCallback<alpha> = jest.fn((value:alpha, decrement:alpha) => {
						return value - decrement as alpha;
					});
					const testCases:TestCase<alpha>[] = [
						{ source: 0.7 as alpha, increment: 0.2 as alpha, resultOrError: 0.5 as alpha },
						{ source: 0.7 as alpha, increment: 0.2 as alpha, throwOrHandle: true, resultOrError: 0.5 as alpha },
						{ source: 0.7 as alpha, increment: 0.2 as alpha, throwOrHandle: overflowCallback, resultOrError: 0.5 as alpha },
						{ source: 0.1 as alpha, increment: 0.2 as alpha, resultOrError: 0 },
						{ source: 0.1 as alpha, increment: 0.2 as alpha, throwOrHandle: true, resultOrError: 'error' },
						{ source: 0.1 as alpha, increment: 0.2 as alpha, throwOrHandle: overflowCallback, shouldHandled: true },
						{ source: 0.9 as alpha, increment: -0.2 as alpha, resultOrError: 1 },
						{ source: 0.9 as alpha, increment: -0.2 as alpha, throwOrHandle: true, resultOrError: 'error' },
						{ source: 0.9 as alpha, increment: -0.2 as alpha, throwOrHandle: overflowCallback, shouldHandled: true },
					];
					const testMethod = jest.fn(minusAlpha);

					test.each(testCases)(
						`value '$source' minus '$increment' must give '$resultOrError'`,
						({ source, increment, throwOrHandle, resultOrError, shouldHandled }) => {
							resolveOperateTestResult(testMethod, source, increment, throwOrHandle, resultOrError, shouldHandled);
						}
					);
			});

			describe('\'percent\' type testing', () => {

					const overflowCallback:OverflowCallback<percent> = jest.fn((value:percent, decrement:percent) => {
						return value - decrement as percent;
					});
					const testCases:TestCase<percent>[] = [
						{ source: 70 as percent, increment: 20 as percent, resultOrError: 50 as percent },
						{ source: 70 as percent, increment: 20 as percent, throwOrHandle: true, resultOrError: 50 as percent },
						{ source: 70 as percent, increment: 20 as percent, throwOrHandle: overflowCallback, resultOrError: 50 as percent },
						{ source: 10 as percent, increment: 20 as percent, resultOrError: 0 },
						{ source: 10 as percent, increment: 20 as percent, throwOrHandle: true, resultOrError: 'error' },
						{ source: 10 as percent, increment: 20 as percent, throwOrHandle: overflowCallback, shouldHandled: true },
						{ source: 90 as percent, increment: -20 as percent, resultOrError: 100 },
						{ source: 90 as percent, increment: -20 as percent, throwOrHandle: true, resultOrError: 'error' },
						{ source: 90 as percent, increment: -20 as percent, throwOrHandle: overflowCallback, shouldHandled: true },
					];
					const testMethod = jest.fn(minusPercent);

					test.each(testCases)(
						`value '$source' minus '$increment' must give '$resultOrError'`,
						({ source, increment, throwOrHandle, resultOrError, shouldHandled }) => {
							resolveOperateTestResult(testMethod, source, increment, throwOrHandle, resultOrError, shouldHandled);
						}
					);
			});

			describe('\'alpha100\' type testing', () => {

					const overflowCallback:OverflowCallback<alpha100> = jest.fn((value:alpha100, decrement:alpha100) => {
						return value - decrement as alpha100;
					});
					const testCases:TestCase<alpha100>[] = [
						{ source: 70 as alpha100, increment: 20 as alpha100, resultOrError: 50 as alpha100 },
						{ source: 70 as alpha100, increment: 20 as alpha100, throwOrHandle: true, resultOrError: 50 as alpha100 },
						{ source: 70 as alpha100, increment: 20 as alpha100, throwOrHandle: overflowCallback, resultOrError: 50 as alpha100 },
						{ source: 10 as alpha100, increment: 20 as alpha100, resultOrError: 0 },
						{ source: 10 as alpha100, increment: 20 as alpha100, throwOrHandle: true, resultOrError: 'error' },
						{ source: 10 as alpha100, increment: 20 as alpha100, throwOrHandle: overflowCallback, shouldHandled: true },
						{ source: 90 as alpha100, increment: -20 as alpha100, resultOrError: 100 },
						{ source: 90 as alpha100, increment: -20 as alpha100, throwOrHandle: true, resultOrError: 'error' },
						{ source: 90 as alpha100, increment: -20 as alpha100, throwOrHandle: overflowCallback, shouldHandled: true },
					];
					const testMethod = jest.fn(minusAlpha100);

					test.each(testCases)(
						`value '$source' minus '$increment' must give '$resultOrError'`,
						({ source, increment, throwOrHandle, resultOrError, shouldHandled }) => {
							resolveOperateTestResult(testMethod, source, increment, throwOrHandle, resultOrError, shouldHandled);
						}
					);
			});
		});

		describe('\'round\' utility method', () => {

			describe('\'percent\' type testing', () => {

					const testMethod = jest.fn(roundPercent);
						const testCases:Array<{ source:percent; floorRound:true | undefined; result:number }> = [
						{ source: 45.4 as percent, floorRound: void 0, result: 45 },
						{ source: 45.5 as percent, floorRound: void 0, result: 46 },
						{ source: 45.9 as percent, floorRound: true, result: 45 },
						{ source: 100 as percent, floorRound: true, result: 100 },
						];
						test.each(testCases)(
						`round '$source' (floor '$floorRound') should give '$result'`,
						({ source, floorRound, result }) => {
								expect(testMethod(source, floorRound)).toEqual(result);
						}
					);
			});
		});
	});
});
