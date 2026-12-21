// Tests packed color conversions, optional opacity, and overflow handling.
// Initializes the global helpers. Run with `pnpm test test/init-color.test.ts`.

/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-color.test.ts
 * Path: test/
 * Author: alexeygara
 * Last modified: 2026-05-09 19:27
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Color types', () => {

	type TestingType = colorRGB | colorARGB | colorRGBA;

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('\'as\' cast utility', () => {

		type OverflowMockMethod<T extends TestingType> = (source:number) => T;
		type TestCase<T extends TestingType> = {
			value:number;
			handlerOrThrow?:true | OverflowMockMethod<T>;
			resultOrError?:T | "error";
			shouldHandled?:true;
		}
		type TargetFunc<T extends TestingType> = (source:number,
												  handleOverflowOrThrowError?:OverflowMockMethod<T> | true) => T;

		const overflowHandler = jest.fn((source:number):TestingType => {
			return source as TestingType;
		});

		const generateCases = <T extends TestingType>(value:number,
													  blackTransparent:T,
													  whiteOpaque:T):TestCase<T>[] => {
			return [
				// default flow with auto cutoff at lower and upper threshold limits:

				{ value: 0, resultOrError: blackTransparent },
				{ value: -0, resultOrError: blackTransparent },
				{ value: 0.1, resultOrError: blackTransparent },
				{ value: 0 - 0.1, resultOrError: blackTransparent },
				{ value: whiteOpaque + 1, resultOrError: whiteOpaque },
				{ value: blackTransparent - 1, resultOrError: blackTransparent },
				{ value: whiteOpaque + 0.1, resultOrError: whiteOpaque },
				{ value: whiteOpaque - 0.1, resultOrError: whiteOpaque - 1 as T },
				{ value: blackTransparent - 0.1, resultOrError: blackTransparent },
				{ value: blackTransparent + 0.1, resultOrError: blackTransparent },
				{ value: Number.NaN, resultOrError: blackTransparent },
				{ value: Number.POSITIVE_INFINITY, resultOrError: whiteOpaque },
				{ value: Number.NEGATIVE_INFINITY, resultOrError: blackTransparent },

				{ value: value, resultOrError: value as T },
				{ value: 0 - value, resultOrError: blackTransparent },

				// flow with throwing error when result is out of range of lower and upper threshold limits:

				{ value: 0, handlerOrThrow: true, resultOrError: blackTransparent },
				{ value: -0, handlerOrThrow: true, resultOrError: blackTransparent },
				{ value: 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: 0 - 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: whiteOpaque + 1, handlerOrThrow: true, resultOrError: "error" },
				{ value: blackTransparent - 1, handlerOrThrow: true, resultOrError: "error" },
				{ value: whiteOpaque + 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: whiteOpaque - 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: blackTransparent - 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: blackTransparent + 0.1, handlerOrThrow: true, resultOrError: "error" },
				{ value: Number.NaN, handlerOrThrow: true, resultOrError: "error" },
				{ value: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },
				{ value: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: "error" },

				{ value: value, handlerOrThrow: true, resultOrError: value as T },
				{ value: 0 - value, handlerOrThrow: true, resultOrError: "error" },

				// flow with manual handle the result that out of range of lower and upper threshold limits:

				{
					value:          0,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					resultOrError:  blackTransparent
				}, {
					value:          -0,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					resultOrError:  blackTransparent
				},
				{
					value:          0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          0 - 0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          whiteOpaque + 1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          blackTransparent - 1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          whiteOpaque + 0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          whiteOpaque - 0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          blackTransparent - 0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          blackTransparent + 0.1,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				}, {
					value:          Number.NaN,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				}, {
					value:          Number.POSITIVE_INFINITY,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				}, {
					value:          Number.NEGATIVE_INFINITY,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
				{
					value:          value,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					resultOrError:  value as T
				},
				{
					value:          0 - value,
					handlerOrThrow: overflowHandler as unknown as OverflowMockMethod<T>,
					shouldHandled:  true
				},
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

		describe('\'colorRGB\' (24-bit color - positive integer numbers) type testing', () => {

			const blackColor:colorRGB = 0x000000;
			const whiteColor:colorRGB = 0xFFFFFF;

			const testCases = generateCases<colorRGB>(0xFA0DE5, blackColor, whiteColor);

			it.each(testCases)(`value '$value' should give '$resultOrError'`,
							   ({
									value,
									handlerOrThrow,
									resultOrError,
									shouldHandled
								}) => {
								   resolveTestResult(asColorRGB,
													 value,
													 handlerOrThrow,
													 resultOrError,
													 shouldHandled);
							   });
		});

		describe('\'colorRGBA\' (32-bit color - positive integer numbers) type testing', () => {

			const blackColor:colorRGBA = 0x00000000;
			const whiteColor:colorRGBA = 0xFFFFFFFF;

			const testCases = generateCases<colorRGBA>(0xFA0DE501, blackColor, whiteColor);

			it.each(testCases)(`value '$value' should give '$resultOrError'`,
							   ({
									value,
									handlerOrThrow,
									resultOrError,
									shouldHandled
								}) => {
								   resolveTestResult(asColorRGBA,
													 value,
													 handlerOrThrow,
													 resultOrError,
													 shouldHandled);
							   });
		});

		describe('\'colorARGB\' (32-bit color - positive integer numbers) type testing', () => {

			const blackColor:colorARGB = 0x00000000;
			const whiteColor:colorARGB = 0xFFFFFFFF;

			const testCases = generateCases<colorARGB>(0x01FA0DE5, blackColor, whiteColor);

			it.each(testCases)(`value '$value' should give '$resultOrError'`,
							   ({
									value,
									handlerOrThrow,
									resultOrError,
									shouldHandled
								}) => {
								   resolveTestResult(asColorARGB,
													 value,
													 handlerOrThrow,
													 resultOrError,
													 shouldHandled);
							   });
		});
	});

	describe('\'rgbColorFrom\' cast utility', () => {

		test.each([
					  [0xFFFFFFFF, 0xFFFFFF],
					  [0x00000000, 0x000000],
					  [0xFFFFFF00, 0xFFFFFF],
					  [0x000000FF, 0x000000],
					  [0xFFFFFFae, 0xFFFFFF],
					  [0x000000ae, 0x000000],
					  [0x123456FF, 0x123456],
					  [0x12345600, 0x123456],
					  [0x123456ae, 0x123456],
				  ])(`RGBA '%s' should give RGB '%s'`, (
			rgba:number, rgb:number
		) => {
			const result:colorRGB = colorFromRGBA(rgba as colorRGBA);
			expect(result).toEqual(rgb);
		});

		test.each([
					  [0xFFFFFFFF, 0xFFFFFF],
					  [0x00000000, 0x000000],
					  [0x00FFFFFF, 0xFFFFFF],
					  [0xFF000000, 0x000000],
					  [0xaeFFFFFF, 0xFFFFFF],
					  [0xae000000, 0x000000],
					  [0xFF123456, 0x123456],
					  [0x00123456, 0x123456],
					  [0xae123456, 0x123456],
				  ])(`ARGB '%s' should give RGB '%s'`, (
			argb:number, rgb:number
		) => {
			const result:colorRGB = colorFromARGB(argb as colorARGB);
			expect(result).toEqual(rgb);
		});
	});

	describe('\'rgbColorTo\' cast utility', () => {

		test.each([
					  [0xFFFFFF, void 0, 0xFFFFFFFF],
					  [0xFFFFFF, 0, 0xFFFFFF00],
					  [0xFFFFFF, 1, 0xFFFFFFFF],
					  [0xFFFFFF, 0.1/*26*/, 0xFFFFFF1A],
					  [0xFFFFFF, 0.499/*127*/, 0xFFFFFF7F],
					  [0xFFFFFF, 0.5/*128*/, 0xFFFFFF80],
					  [0xFFFFFF, 0.9/*230*/, 0xFFFFFFE6],

					  [0x000000, void 0, 0x000000FF],
					  [0x000000, 0, 0x00000000],
					  [0x000000, 1, 0x000000FF],
					  [0x000000, 0.1/*26*/, 0x0000001A],
					  [0x000000, 0.499/*127*/, 0x0000007F],
					  [0x000000, 0.5/*128*/, 0x00000080],
					  [0x000000, 0.9/*230*/, 0x000000E6],

					  [0x123456, void 0, 0x123456FF],
					  [0x123456, 0, 0x12345600],
					  [0x123456, 1, 0x123456FF],
					  [0x123456, 0.1/*26*/, 0x1234561A],
					  [0x123456, 0.499/*127*/, 0x1234567F],
					  [0x123456, 0.5/*128*/, 0x12345680],
					  [0x123456, 0.9/*230*/, 0x123456E6],
				  ])(`RGB '%s' should give RGBA '%s'`, (
			rgb:number, alpha:number | undefined, rgba:number
		) => {
			const result:colorRGBA = colorToRGBA(rgb as colorRGB, alpha as alpha);
			expect(result).toEqual(rgba);
		});

		test.each([
					  [0xFFFFFF, void 0, 0xFFFFFFFF],
					  [0xFFFFFF, 0, 0x00FFFFFF],
					  [0xFFFFFF, 1, 0xFFFFFFFF],
					  [0xFFFFFF, 0.1/*26*/, 0x1AFFFFFF],
					  [0xFFFFFF, 0.499/*127*/, 0x7FFFFFFF],
					  [0xFFFFFF, 0.5/*128*/, 0x80FFFFFF],
					  [0xFFFFFF, 0.9/*230*/, 0xE6FFFFFF],

					  [0x000000, void 0, 0xFF000000],
					  [0x000000, 0, 0x00000000],
					  [0x000000, 1, 0xFF000000],
					  [0x000000, 0.1/*26*/, 0x1A000000],
					  [0x000000, 0.499/*127*/, 0x7F000000],
					  [0x000000, 0.5/*128*/, 0x80000000],
					  [0x000000, 0.9/*230*/, 0xE6000000],

					  [0x123456, void 0, 0xFF123456],
					  [0x123456, 0, 0x00123456],
					  [0x123456, 1, 0xFF123456],
					  [0x123456, 0.1/*26*/, 0x1a123456],
					  [0x123456, 0.499/*127*/, 0x7f123456],
					  [0x123456, 0.5/*128*/, 0x80123456],
					  [0x123456, 0.9/*230*/, 0xe6123456],
				  ])(`RGB '%s' should give ARGB '%s'`, (
			rgb:number, alpha:number | undefined, argb:number
		) => {
			const result:colorARGB = colorToARGB(rgb as colorRGB, alpha as alpha);
			expect(result).toEqual(argb);
		});
	});
});