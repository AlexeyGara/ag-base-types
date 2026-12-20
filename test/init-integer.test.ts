// Tests bounded integer conversions and arithmetic, including overflow callbacks.
// Initializes the global helpers. Run with `pnpm test test/init-integer.test.ts`.

/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-integer.test.ts
 * Path: test/
 * Author: alexeygara
 * Last modified: 2026-05-08 09:23
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Integer types', () => {

	type TestingType = pint | uint | int;

	beforeEach(() => {
		jest.clearAllMocks();
	});

	type OverflowMockMethod<T extends TestingType> = (source:T, operand:number) => T;
	type TestCase<T extends TestingType> = {
		value:T;
		operand:number;
		handlerOrThrow?:true | OverflowMockMethod<T>;
		resultOrError?:integer | "error";
		shouldHandled?:true;
	};
	type TargetFunc<T extends TestingType> = (source:T, operand:number,
											  handleOverflowOrThrowError?:OverflowMockMethod<T> | true) => T;

	describe('\'plus\' utility method', () => {

		const overflowHandler = jest.fn(<T extends TestingType>(source:T, operand:number):T => {
			return <number>source + operand as T;
		});

		const generateTestCases = <T extends TestingType>(value:T, upperLimit:T, lowerLimit:T):TestCase<T>[] => {

			const minIncrement = Math.max(Number.MIN_SAFE_INTEGER,
										  Math.min(Number.MAX_SAFE_INTEGER,
												   lowerLimit - value)) as T;
			const maxIncrement = Math.min(Number.MAX_SAFE_INTEGER,
										  Math.max(Number.MIN_SAFE_INTEGER,
												   upperLimit - value)) as T;

			return [
				// default flow with auto cutoff at lower and upper threshold limits:

				{ value: 0 as T, operand: upperLimit, resultOrError: upperLimit },
				{ value: 0 as T, operand: lowerLimit, resultOrError: lowerLimit },

				{ value, operand: 0, resultOrError: value },
				{ value, operand: Number.NaN, resultOrError: value },
				{ value, operand: Number.POSITIVE_INFINITY, resultOrError: upperLimit },
				{ value, operand: Number.NEGATIVE_INFINITY, resultOrError: lowerLimit },
				{
					value, operand: 0 - value,
					resultOrError:  Math.max(lowerLimit, Math.min(upperLimit, 0)) as T
				},

				{ value, operand: 2, resultOrError: value + 2 as T },
				{ value, operand: -2, resultOrError: value - 2 as T },

				{ value, operand: 2.5, resultOrError: value + 2 as T },
				{ value, operand: -1.5, resultOrError: value - 1 as T },

				{
					value, operand: maxIncrement,
					resultOrError:  value > 0 ? upperLimit : value + maxIncrement as T
				},
				{
					value, operand: minIncrement,
					resultOrError:  value < 0 ? lowerLimit : value + minIncrement as T
				},

				{
					value, operand: maxIncrement + 1,
					resultOrError:  Math.min(upperLimit, value + (maxIncrement + 1)) as T
				},
				{
					value, operand: minIncrement - 1,
					resultOrError:  Math.max(lowerLimit, value + (minIncrement - 1)) as T
				},

				{
					value, operand: maxIncrement + 1.5,
					resultOrError:  Math.min(upperLimit, value + maxIncrement + 1) as T
				},
				{
					value, operand: minIncrement - 0.5,
					resultOrError:  Math.max(lowerLimit, value + (minIncrement - 1)) as T
				},

				// flow with throwing error when result is out of range of lower and upper threshold limits:

				{ value, operand: 0, handlerOrThrow: true, resultOrError: value },
				{ value, operand: Number.NaN, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{
					value, operand: 0 - value, handlerOrThrow: true,
					resultOrError:  lowerLimit > 0 ? "error" : Math.max(lowerLimit, Math.min(upperLimit, 0)) as T
				},

				{ value, operand: 2, handlerOrThrow: true, resultOrError: value + 2 as T },
				{ value, operand: -2, handlerOrThrow: true, resultOrError: value - 2 as T },

				{ value, operand: 2.5, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: -1.5, handlerOrThrow: true, resultOrError: "error" },

				{
					value, operand: maxIncrement, handlerOrThrow: true,
					resultOrError:  value > 0 ? upperLimit : value + maxIncrement as T
				},
				{
					value, operand: minIncrement, handlerOrThrow: true,
					resultOrError:  value < 0 ? lowerLimit : value + minIncrement as T
				},

				{ value, operand: maxIncrement + 1, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: minIncrement - 1, handlerOrThrow: true, resultOrError: "error" },

				{
					value, operand: maxIncrement + 1.5, handlerOrThrow: true,
					resultOrError:  "error"
				},
				{
					value, operand: minIncrement - 0.5, handlerOrThrow: true,
					resultOrError:  "error"
				},

				// flow with manual handle the result that out of range of lower and upper threshold limits:

				{ value, operand: 0, handlerOrThrow: overflowHandler, resultOrError: value },
				{ value, operand: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
				{
					value, operand: 0 - value, handlerOrThrow: overflowHandler,
					resultOrError:  lowerLimit > 0 ? void 0 :
									Math.max(lowerLimit, Math.min(upperLimit, 0)) as T,
					shouldHandled:  lowerLimit > 0 ? true : void 0
				},

				{
					value, operand: 2, handlerOrThrow: overflowHandler, resultOrError: value + 2 as T
				},
				{
					value, operand: -2, handlerOrThrow: overflowHandler, resultOrError: value - 2 as T
				},

				{ value, operand: 2.5, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: -1.5, handlerOrThrow: overflowHandler, shouldHandled: true },

				{
					value, operand: maxIncrement, handlerOrThrow: overflowHandler,
					resultOrError:  value > 0 ? upperLimit : value + maxIncrement as T
				},
				{
					value, operand: minIncrement, handlerOrThrow: overflowHandler,
					resultOrError:  value < 0 ? lowerLimit : value + minIncrement as T
				},

				{
					value, operand: maxIncrement + 1, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
				{
					value, operand: minIncrement - 1, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},

				{
					value, operand: maxIncrement + 1.5, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
				{
					value, operand: minIncrement - 0.5, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
			];
		};

		const resolveTestResult = <T extends TestingType>(testUnit:TargetFunc<T>,
														  value:T, operand:number,
														  handlerOrThrow?:true | OverflowMockMethod<T>,
														  resultOrError?:number | "error",
														  shouldHandled?:true):void => {
			if(resultOrError === "error") {
				expect(() => testUnit(value, operand, handlerOrThrow)).toThrow();
			}
			else {
				const result = testUnit(value, operand, handlerOrThrow);
				if(typeof resultOrError === 'number') {
					expect(result).toEqual(resultOrError);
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
		};

		describe('Test \'pint\' types & utilities', () => {

			const lowerLimit = 0;

			describe('PInt (truncated pseudo 64-bit positive integer) type testing', () => {

				const upperLimit:pint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:pint      = 512;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint>[] = generateTestCases<pint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusPInt,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt32 (truncated 32-bit positive integer) type testing', () => {

				const upperLimit:pint32 = 2147483647/*0x7FFFFFFF*/;
				const value:pint32      = 256;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint32>[] = generateTestCases<pint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusPInt32,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt16 (truncated 16-bit positive integer) type testing', () => {

				const upperLimit:pint16 = 32767/*0x7FFF*/;
				const value:pint16      = 128;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint16>[] = generateTestCases<pint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusPInt16,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt8 (truncated 8-bit positive integer) type testing', () => {

				const upperLimit:pint8 = 127/*0x7F*/;
				const value:pint8      = 100;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint8>[] = generateTestCases<pint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusPInt8,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt4 (truncated 4-bit positive integer) type testing', () => {

				const upperLimit:pint4 = 7/*0x7*/;
				const value:pint4      = 3;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint4>[] = generateTestCases<pint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusPInt4,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'uint\' type & utilities', () => {

			const lowerLimit = 0;

			describe('UInt (pseudo 64-bit unsigned integer) type testing', () => {

				const upperLimit:uint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uint      = 1024;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint>[] = generateTestCases<uint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUInt,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt32 (32-bit unsigned integer) type testing', () => {

				const upperLimit:uint32 = 4294967295/*0xFFFFFFFF*/;
				const value:uint32      = 256;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint32>[] = generateTestCases<uint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUInt32,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt16 (16-bit unsigned integer) type testing', () => {

				const upperLimit:uint16 = 65535/*0xFFFF*/;
				const value:uint16      = 128;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint16>[] = generateTestCases<uint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUInt16,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt8 (8-bit unsigned integer) type testing', () => {

				const upperLimit:uint8 = 255/*0xFF*/;
				const value:uint8      = 100;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint8>[] = generateTestCases<uint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUInt8,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt4 (4-bit unsigned integer) type testing', () => {

				const upperLimit:uint4 = 15/*0xF*/;
				const value:uint4      = 3;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint4>[] = generateTestCases<uint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUInt4,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'int\' type & utilities', () => {

			[1024 as int, -1024 as int].map((value:int):void => {

				describe(`${value < 0 ? '-' : ''}Int (pseudo 64-bit signed integer) type testing`, () => {

					const lowerLimit:int = -9007199254740991/*Number.MIN_SAFE_INTEGER*/;
					const upperLimit:int = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int>[] = generateTestCases<int>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(plusInt,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int32, -512 as int32].map((value:int32):void => {

				describe(`${value < 0 ? '-' : ''}Int32 (32-bit signed integer) type testing`, () => {

					const lowerLimit:int   = -2147483648/*-0x80000000*/;
					const upperLimit:int32 = 2147483647/*0x7FFFFFFF*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int32>[] = generateTestCases<int32>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(plusInt32,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int16, -512 as int16].map((value:int16):void => {

				describe(`${value < 0 ? '-' : ''}Int16 (16-bit signed integer) type testing`, () => {

					const lowerLimit:int16 = -32768/*-0x8000*/;
					const upperLimit:int16 = 32767/*0x7FFF*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int16>[] = generateTestCases<int16>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(plusInt16,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[100 as int8, -100 as int8].map((value:int8):void => {

				describe(`${value < 0 ? '-' : ''}Int8 (8-bit signed integer) type testing`, () => {

					const lowerLimit:int8 = -128/*-0x80*/;
					const upperLimit:int8 = 127/*0x7F*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int8>[] = generateTestCases<int8>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(plusInt8,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[3 as int4, -3 as int4].map((value:int4):void => {

				describe(`${value < 0 ? '-' : ''}Int4 (4-bit signed integer) type testing`, () => {

					const lowerLimit:int4 = -8/*-0x8*/;
					const upperLimit:int4 = 7/*0x7*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int4>[] = generateTestCases<int4>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(plusInt4,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});
		});

		describe('Test \'uintMoreZero\' type & utilities', () => {

			const lowerLimit = 1;

			describe('UIntMoreZero utility method \'plus\' coverage', () => {

				const upperLimit:uintMoreZero = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uintMoreZero      = 1024;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uintMoreZero>[] = generateTestCases<uintMoreZero>(value, upperLimit,
																							   lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(plusUIntNot0,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});
	});

	describe('\'minus\' utility method', () => {

		const overflowHandler = jest.fn(<T extends TestingType>(source:T, operand:number):T => {
			return <number>source - operand as T;
		});

		const generateTestCases = <T extends TestingType>(value:T, upperLimit:T, lowerLimit:T):TestCase<T>[] => {

			const maxDecrement = Math.max(Number.MIN_SAFE_INTEGER,
										  Math.min(Number.MAX_SAFE_INTEGER,
												   value - lowerLimit)) as T;
			const minDecrement = Math.min(Number.MAX_SAFE_INTEGER,
										  Math.max(Number.MIN_SAFE_INTEGER,
												   value - upperLimit)) as T;

			return [
				// default flow with auto cutoff at lower and upper threshold limits:

				{
					value:         0 as T, operand: upperLimit,
					resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0 - upperLimit)) as T
				},
				{
					value:         0 as T, operand: lowerLimit,
					resultOrError: Math.min(upperLimit, Math.max(lowerLimit, 0 - lowerLimit)) as T
				},

				{ value, operand: 0, resultOrError: value },
				{ value, operand: Number.NaN, resultOrError: value },
				{ value, operand: Number.POSITIVE_INFINITY, resultOrError: lowerLimit },
				{ value, operand: Number.NEGATIVE_INFINITY, resultOrError: upperLimit },
				{
					value, operand: 0 - value,
					resultOrError:  Math.max(lowerLimit, Math.min(upperLimit, value * 2)) as T
				},

				{ value, operand: 2, resultOrError: value - 2 as T },
				{ value, operand: -2, resultOrError: value + 2 as T },

				{ value, operand: 2.5, resultOrError: value - 2 as T },
				{ value, operand: -1.5, resultOrError: value + 1 as T },

				{
					value, operand: maxDecrement,
					resultOrError:  value < 0 ? lowerLimit : value - maxDecrement as T
				},
				{
					value, operand: minDecrement,
					resultOrError:  value > 0 ? upperLimit : value - minDecrement as T
				},

				{
					value, operand: maxDecrement + 1,
					resultOrError:  Math.max(lowerLimit, value - (maxDecrement + 1)) as T
				},
				{
					value, operand: minDecrement - 1,
					resultOrError:  Math.min(upperLimit, value - (minDecrement - 1)) as T
				},

				{
					value, operand: maxDecrement + 1.5,
					resultOrError:  Math.max(lowerLimit, value - (maxDecrement + 1)) as T
				},
				{
					value, operand: minDecrement - 0.5,
					resultOrError:  Math.min(upperLimit, value - (minDecrement - 1)) as T
				},

				// flow with throwing error when result is out of range of lower and upper threshold limits:

				{ value, operand: 0, handlerOrThrow: true, resultOrError: value },
				{ value, operand: Number.NaN, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{
					value, operand: 0 - value, handlerOrThrow: true,
					resultOrError:  upperLimit < value * 2 || lowerLimit > value * 2 ? "error" :
									Math.min(upperLimit, Math.max(lowerLimit, value * 2)) as T
				},

				{ value, operand: 2, handlerOrThrow: true, resultOrError: value - 2 as T },
				{ value, operand: -2, handlerOrThrow: true, resultOrError: value + 2 as T },

				{ value, operand: 2.5, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: -1.5, handlerOrThrow: true, resultOrError: "error" },

				{
					value, operand: maxDecrement, handlerOrThrow: true,
					resultOrError:  value < 0 ? lowerLimit : value - maxDecrement as T
				},
				{
					value, operand: minDecrement, handlerOrThrow: true,
					resultOrError:  value > 0 ? upperLimit : value - minDecrement as T
				},

				{ value, operand: maxDecrement + 1, handlerOrThrow: true, resultOrError: "error" },
				{ value, operand: minDecrement - 1, handlerOrThrow: true, resultOrError: "error" },

				{
					value, operand: maxDecrement + 1.5, handlerOrThrow: true,
					resultOrError:  "error"
				},
				{
					value, operand: minDecrement - 0.5, handlerOrThrow: true,
					resultOrError:  "error"
				},

				// flow with manual handle the result that out of range of lower and upper threshold limits:

				{ value, operand: 0, handlerOrThrow: overflowHandler, resultOrError: value },
				{ value, operand: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
				{
					value, operand: 0 - value, handlerOrThrow: overflowHandler,
					resultOrError:  upperLimit < value * 2 || lowerLimit > value * 2 ? void 0 :
									Math.max(lowerLimit, Math.min(upperLimit, value * 2)) as T,
					shouldHandled:  upperLimit < value * 2 || lowerLimit > value * 2 ? true : void 0
				},

				{
					value, operand: 2, handlerOrThrow: overflowHandler,
					resultOrError:  value - 2 as T
				},
				{
					value, operand: -2, handlerOrThrow: overflowHandler,
					resultOrError:  value + 2 as T
				},

				{ value, operand: 2.5, handlerOrThrow: overflowHandler, shouldHandled: true },
				{ value, operand: -1.5, handlerOrThrow: overflowHandler, shouldHandled: true },

				{
					value, operand: maxDecrement, handlerOrThrow: overflowHandler,
					resultOrError:  value < 0 ? lowerLimit : value - maxDecrement as T
				},
				{
					value, operand: minDecrement, handlerOrThrow: overflowHandler,
					resultOrError:  value > 0 ? upperLimit : value - minDecrement as T
				},

				{
					value, operand: maxDecrement + 1, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
				{
					value, operand: minDecrement - 1, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},

				{
					value, operand: maxDecrement + 1.5, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
				{
					value, operand: minDecrement - 0.5, handlerOrThrow: overflowHandler,
					shouldHandled:  true
				},
			];
		};

		const resolveTestResult = <T extends TestingType>(testUnit:TargetFunc<T>,
														  value:T, operand:number,
														  handlerOrThrow?:true | OverflowMockMethod<T>,
														  resultOrError?:number | "error",
														  shouldHandled?:true):void => {
			if(resultOrError === "error") {
				expect(() => testUnit(value, operand, handlerOrThrow)).toThrow();
			}
			else {
				const result = testUnit(value, operand, handlerOrThrow);
				if(typeof resultOrError === 'number') {
					expect(result).toEqual(resultOrError);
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
		};

		describe('Test \'pint\' types & utilities', () => {

			const lowerLimit = 0;

			describe('PInt (truncated pseudo 64-bit positive integer) type testing', () => {

				const upperLimit:pint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:pint      = 512;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint>[] = generateTestCases<pint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusPInt,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt32 (truncated 32-bit positive integer) type testing', () => {

				const upperLimit:pint32 = 2147483647/*0x7FFFFFFF*/;
				const value:pint32      = 256;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint32>[] = generateTestCases<pint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusPInt32,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt16 (truncated 16-bit positive integer) type testing', () => {

				const upperLimit:pint16 = 32767/*0x7FFF*/;
				const value:pint16      = 128;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint16>[] = generateTestCases<pint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusPInt16,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt8 (truncated 8-bit positive integer) type testing', () => {

				const upperLimit:pint8 = 127/*0x7F*/;
				const value:pint8      = 100;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint8>[] = generateTestCases<pint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusPInt8,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt4 (truncated 4-bit positive integer) type testing', () => {

				const upperLimit:pint4 = 7/*0x7*/;
				const value:pint4      = 3;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<pint4>[] = generateTestCases<pint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusPInt4,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'uint\' type & utilities', () => {

			const lowerLimit = 0;

			describe('UInt (pseudo 64-bit unsigned integer) type testing', () => {

				const upperLimit:uint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uint      = 1024;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint>[] = generateTestCases<uint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUInt,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt32 (32-bit unsigned integer) type testing', () => {

				const upperLimit:uint32 = 4294967295/*0xFFFFFFFF*/;
				const value:uint32      = 256;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint32>[] = generateTestCases<uint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUInt32,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt16 (16-bit unsigned integer) type testing', () => {

				const upperLimit:uint16 = 65535/*0xFFFF*/;
				const value:uint16      = 128;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint16>[] = generateTestCases<uint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUInt16,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt8 (8-bit unsigned integer) type testing', () => {

				const upperLimit:uint8 = 255/*0xFF*/;
				const value:uint8      = 100;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint8>[] = generateTestCases<uint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUInt8,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt4 (4-bit unsigned integer) type testing', () => {

				const upperLimit:uint4 = 15/*0xF*/;
				const value:uint4      = 3;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uint4>[] = generateTestCases<uint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUInt4,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'int\' type & utilities', () => {

			[1024 as int, -1024 as int].map((value:int):void => {

				describe(`${value < 0 ? '-' : ''}Int (pseudo 64-bit signed integer) type testing`, () => {

					const lowerLimit:int = -9007199254740991/*Number.MIN_SAFE_INTEGER*/;
					const upperLimit:int = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int>[] = generateTestCases<int>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(minusInt,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int32, -512 as int32].map((value:int32):void => {

				describe(`${value < 0 ? '-' : ''}Int32 (32-bit signed integer) type testing`, () => {

					const lowerLimit:int   = -2147483648/*-0x80000000*/;
					const upperLimit:int32 = 2147483647/*0x7FFFFFFF*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int32>[] = generateTestCases<int32>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(minusInt32,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int16, -512 as int16].map((value:int16):void => {

				describe(`${value < 0 ? '-' : ''}Int16 (16-bit signed integer) type testing`, () => {

					const lowerLimit:int16 = -32768/*-0x8000*/;
					const upperLimit:int16 = 32767/*0x7FFF*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int16>[] = generateTestCases<int16>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(minusInt16,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[100 as int8, -100 as int8].map((value:int8):void => {

				describe(`${value < 0 ? '-' : ''}Int8 (8-bit signed integer) type testing`, () => {

					const lowerLimit:int8 = -128/*-0x80*/;
					const upperLimit:int8 = 127/*0x7F*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int8>[] = generateTestCases<int8>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(minusInt8,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[3 as int4, -3 as int4].map((value:int4):void => {

				describe(`${value < 0 ? '-' : ''}Int4 (4-bit signed integer) type testing`, () => {

					const lowerLimit:int4 = -8/*-0x8*/;
					const upperLimit:int4 = 7/*0x7*/;

					describe('method \'minus\' coverage', () => {

						const testCases:TestCase<int4>[] = generateTestCases<int4>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
										   ({
												value, operand,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(minusInt4,
																 value, operand,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});
		});

		describe('Test \'uintMoreZero\' type & utilities', () => {

			const lowerLimit = 1;

			describe('UIntMoreZero utility method \'plus\' coverage', () => {

				const upperLimit:uintMoreZero = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uintMoreZero      = 1024;

				describe('method \'minus\' coverage', () => {

					const testCases:TestCase<uintMoreZero>[] = generateTestCases<uintMoreZero>(value, upperLimit,
																							   lowerLimit);

					it.each(testCases)(`value '$value' and operand '$operand' must give '$resultOrError'`,
									   ({
											value, operand,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(minusUIntNot0,
															 value, operand,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});
	});

	describe('\'as\' cast utility', () => {

		type OverflowMockMethod<T extends TestingType> = (source:number) => T;
		type TestCase<T extends TestingType> = {
			value:number;
			handlerOrThrow?:true | OverflowMockMethod<T>;
			resultOrError?:integer | "error";
			shouldHandled?:true;
		};
		type TargetFunc<T extends TestingType> = (source:number,
												  handleOverflowOrThrowError?:OverflowMockMethod<T> | true) => T;

		const overflowHandler = jest.fn((source:number):TestingType => {
			return source as TestingType;
		});

		const generateTestCases = <T extends TestingType>(value:number, upperLimit:T, lowerLimit:T):TestCase<T>[] => {

			return [
				// default flow with auto cutoff at lower and upper threshold limits:

				{ value: 0, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0)) as T },
				{ value: -0, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0)) as T },
				{ value: 0.1, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0)) as T },
				{ value: 0 - 0.1, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0)) as T },
				{ value: Number.NaN, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0)) as T },
				{ value: Number.POSITIVE_INFINITY, resultOrError: upperLimit },
				{ value: Number.NEGATIVE_INFINITY, resultOrError: lowerLimit },

				{ value: value, resultOrError: value as T },
				{ value: 0 - value, resultOrError: Math.max(lowerLimit, Math.min(upperLimit, 0 - value)) as T },

				// flow with throwing error when result is out of range of lower and upper threshold limits:

				{
					value:         0, handlerOrThrow: true,
					resultOrError: lowerLimit > 0 || upperLimit < 0 ? "error" : 0
				},
				{ value: Number.NaN, handlerOrThrow: true, resultOrError: "error" },
				{ value: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{ value: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },

				{ value: value, handlerOrThrow: true, resultOrError: value as T },
				{
					value:         0 - value, handlerOrThrow: true,
					resultOrError: lowerLimit > 0 - value || upperLimit < 0 - value ? "error" :
								   Math.max(lowerLimit, Math.min(upperLimit, 0 - value)) as T
				},

				// flow with manual handle the result that out of range of lower and upper threshold limits:

				{
					value:         0, handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled: lowerLimit > 0 || upperLimit < 0 ? true : void 0,
					resultOrError: lowerLimit > 0 || upperLimit < 0 ? void 0 :
								   Math.max(lowerLimit, Math.min(upperLimit, 0)) as T
				},
				{
					value:         Number.NaN, handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled: true
				},
				{
					value:          Number.POSITIVE_INFINITY,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          Number.NEGATIVE_INFINITY,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},

				{
					value:         value, handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					resultOrError: value as T
				},
				{
					value:         0 - value, handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled: lowerLimit > 0 - value || upperLimit < 0 - value ? true : void 0,
					resultOrError: lowerLimit > 0 - value || upperLimit < 0 - value ? void 0 :
								   Math.max(lowerLimit, Math.min(upperLimit, 0 - value)) as T
				}
			];
		};

		const resolveTestResult = <T extends TestingType>(testUnit:TargetFunc<T>,
														  value:number,
														  handlerOrThrow?:true | OverflowMockMethod<T>,
														  resultOrError?:number | "error",
														  shouldHandled?:true):void => {
			if(resultOrError === "error") {
				expect(() => testUnit(value, handlerOrThrow)).toThrow();
			}
			else {
				const result = testUnit(value, handlerOrThrow);
				if(typeof resultOrError === 'number') {
					expect(result).toEqual(resultOrError);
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
		};

		describe('Test \'pint\' types & utilities', () => {

			const lowerLimit = 0;

			describe('PInt (truncated pseudo 64-bit positive integer) type testing', () => {

				const upperLimit:pint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:pint      = 512;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<pint>[] = generateTestCases<pint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asPInt,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt32 (truncated 32-bit positive integer) type testing', () => {

				const upperLimit:pint32 = 2147483647/*0x7FFFFFFF*/;
				const value:pint32      = 256;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<pint32>[] = generateTestCases<pint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asPInt32,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt16 (truncated 16-bit positive integer) type testing', () => {

				const upperLimit:pint16 = 32767/*0x7FFF*/;
				const value:pint16      = 128;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<pint16>[] = generateTestCases<pint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asPInt16,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt8 (truncated 8-bit positive integer) type testing', () => {

				const upperLimit:pint8 = 127/*0x7F*/;
				const value:pint8      = 100;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<pint8>[] = generateTestCases<pint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asPInt8,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('PInt4 (truncated 4-bit positive integer) type testing', () => {

				const upperLimit:pint4 = 7/*0x7*/;
				const value:pint4      = 3;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<pint4>[] = generateTestCases<pint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asPInt4,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'uint\' type & utilities', () => {

			const lowerLimit = 0;

			describe('UInt (pseudo 64-bit unsigned integer) type testing', () => {

				const upperLimit:uint = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uint      = 1024;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uint>[] = generateTestCases<uint>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUInt,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt32 (32-bit unsigned integer) type testing', () => {

				const upperLimit:uint32 = 4294967295/*0xFFFFFFFF*/;
				const value:uint32      = 256;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uint32>[] = generateTestCases<uint32>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUInt32,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt16 (16-bit unsigned integer) type testing', () => {

				const upperLimit:uint16 = 65535/*0xFFFF*/;
				const value:uint16      = 128;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uint16>[] = generateTestCases<uint16>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUInt16,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt8 (8-bit unsigned integer) type testing', () => {

				const upperLimit:uint8 = 255/*0xFF*/;
				const value:uint8      = 100;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uint8>[] = generateTestCases<uint8>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUInt8,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});

			describe('UInt4 (4-bit unsigned integer) type testing', () => {

				const upperLimit:uint4 = 15/*0xF*/;
				const value:uint4      = 3;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uint4>[] = generateTestCases<uint4>(value, upperLimit, lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUInt4,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});

		describe('Test \'int\' type & utilities', () => {

			[1024 as int, -1024 as int].map((value:int):void => {

				describe(`${value < 0 ? '-' : ''}Int (pseudo 64-bit signed integer) type testing`, () => {

					const lowerLimit:int = -9007199254740991/*Number.MIN_SAFE_INTEGER*/;
					const upperLimit:int = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;

					describe('cast \'as\' coverage', () => {

						const testCases:TestCase<int>[] = generateTestCases<int>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' should give '$resultOrError'`,
										   ({
												value,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(asInt,
																 value,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int32, -512 as int32].map((value:int32):void => {

				describe(`${value < 0 ? '-' : ''}Int32 (32-bit signed integer) type testing`, () => {

					const lowerLimit:int   = -2147483648/*-0x80000000*/;
					const upperLimit:int32 = 2147483647/*0x7FFFFFFF*/;

					describe('cast \'as\' coverage', () => {

						const testCases:TestCase<int32>[] = generateTestCases<int32>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' should give '$resultOrError'`,
										   ({
												value,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(asInt32,
																 value,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[512 as int16, -512 as int16].map((value:int16):void => {

				describe(`${value < 0 ? '-' : ''}Int16 (16-bit signed integer) type testing`, () => {

					const lowerLimit:int16 = -32768/*-0x8000*/;
					const upperLimit:int16 = 32767/*0x7FFF*/;

					describe('cast \'as\' coverage', () => {

						const testCases:TestCase<int16>[] = generateTestCases<int16>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' should give '$resultOrError'`,
										   ({
												value,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(asInt16,
																 value,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[100 as int8, -100 as int8].map((value:int8):void => {

				describe(`${value < 0 ? '-' : ''}Int8 (8-bit signed integer) type testing`, () => {

					const lowerLimit:int8 = -128/*-0x80*/;
					const upperLimit:int8 = 127/*0x7F*/;

					describe('cast \'as\' coverage', () => {

						const testCases:TestCase<int8>[] = generateTestCases<int8>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' should give '$resultOrError'`,
										   ({
												value,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(asInt8,
																 value,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});

			[3 as int4, -3 as int4].map((value:int4):void => {

				describe(`${value < 0 ? '-' : ''}Int4 (4-bit signed integer) type testing`, () => {

					const lowerLimit:int4 = -8/*-0x8*/;
					const upperLimit:int4 = 7/*0x7*/;

					describe('cast \'as\' coverage', () => {

						const testCases:TestCase<int4>[] = generateTestCases<int4>(value, upperLimit, lowerLimit);

						it.each(testCases)(`value '$value' should give '$resultOrError'`,
										   ({
												value,
												handlerOrThrow,
												resultOrError,
												shouldHandled
											}) => {
											   resolveTestResult(asInt4,
																 value,
																 handlerOrThrow,
																 resultOrError,
																 shouldHandled);
										   });
					});
				});
			});
		});

		describe('Test \'uintMoreZero\' type & utilities', () => {

			const lowerLimit = 1;

			describe('UIntMoreZero utility method \'plus\' coverage', () => {

				const upperLimit:uintMoreZero = 9007199254740991/*Number.MAX_SAFE_INTEGER*/;
				const value:uintMoreZero      = 1024;

				describe('cast \'as\' coverage', () => {

					const testCases:TestCase<uintMoreZero>[] = generateTestCases<uintMoreZero>(value, upperLimit,
																							   lowerLimit);

					it.each(testCases)(`value '$value' should give '$resultOrError'`,
									   ({
											value,
											handlerOrThrow,
											resultOrError,
											shouldHandled
										}) => {
										   resolveTestResult(asUIntNot0,
															 value,
															 handlerOrThrow,
															 resultOrError,
															 shouldHandled);
									   });
				});
			});
		});
	});
});
