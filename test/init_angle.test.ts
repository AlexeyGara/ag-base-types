/*
 * Copyright © 2026 Alexey Gara
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init_angle.test.ts
 * Path: test/
 * Author: alexeygara
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Angle types', () => {

	type TestingType = degrees180 | degrees360 | degrees | radians;
	type OverflowHandler<T extends TestingType> = (source:number) => T;
	type TestCase<T extends TestingType> = {
		source:number;
		handlerOrThrow?:true | OverflowHandler<T>;
		resultOrError?:T | 'error';
		shouldHandled?:true;
	};
	type TargetFunc<T extends TestingType> = (
		source:number,
		handlerOrThrow?:true | OverflowHandler<T>
	) => T;
	type OperateOverflowHandler<T extends TestingType> = (source:T, operand:number) => T;
	type OperateFunc<T extends TestingType> = (
		source:T,
		operand:number,
		handlerOrThrow?:true | OperateOverflowHandler<T>
	) => T;

	beforeEach(() => {
		jest.clearAllMocks();
	});

	const resolveTestResult = <T extends TestingType>(
		testMethod:TargetFunc<T>,
		source:number,
		handlerOrThrow?:true | OverflowHandler<T>,
		resultOrError?:T | 'error',
		shouldHandled?:true
	):void => {
		if(resultOrError === 'error') {
			expect(() => testMethod(source, handlerOrThrow)).toThrow();
		}
		else {
			const result = testMethod(source, handlerOrThrow);
			if(typeof resultOrError === 'number') {
				expect(result).toEqual(resultOrError);
			}
			if(handlerOrThrow && handlerOrThrow !== true) {
				if(shouldHandled) {
					expect(handlerOrThrow).toHaveBeenCalledWith(source);
				}
				else {
					expect(handlerOrThrow).not.toHaveBeenCalled();
				}
			}
		}
	};

	const resolveNonFiniteOperand = <T extends TestingType>(
		testMethod:OperateFunc<T>,
		source:T,
		operand:number
	):void => {
		expect(testMethod(source, operand)).toEqual(source);
		expect(() => testMethod(source, operand, true)).toThrow();

		const overflowHandler:OperateOverflowHandler<T> = jest.fn(
			(handledSource:T, handledOperand:number):T => {
				void handledOperand;
				return handledSource + 1 as T;
			}
		);

		expect(testMethod(source, operand, overflowHandler)).toEqual(source + 1);
		expect(overflowHandler).toHaveBeenCalledWith(source, operand);
	};

	describe('asDegrees180 cast utility', () => {

		const overflowHandler:OverflowHandler<degrees180> = jest.fn(
			(source:number):degrees180 => source as degrees180
		);
		const testCases:TestCase<degrees180>[] = [
			// Default flow: normalize angles into the range (-180 .. 180].
			{ source: 0, resultOrError: 0 },
			{ source: 180, resultOrError: 180 },
			{ source: 90.5, resultOrError: 90.5 as degrees180 },
			{ source: 181, resultOrError: -179 as degrees180 },
			{ source: 540, resultOrError: 180 },
			{ source: 180.5, resultOrError: -179.5 as degrees180 },
			{ source: 700, resultOrError: -20 as degrees180 },
			{ source: -180, resultOrError: 180 },
			{ source: -180.5, resultOrError: 179.5 as degrees180 },
			{ source: -181, resultOrError: 179 as degrees180 },
			{ source: -500, resultOrError: -140 as degrees180 },
			{ source: -700, resultOrError: 20 as degrees180 },
			{ source: Number.NaN, resultOrError: 0 },
			{ source: Number.POSITIVE_INFINITY, resultOrError: 0 },
			{ source: Number.NEGATIVE_INFINITY, resultOrError: 0 },

			// Throw on invalid input or values outside the target range.
			{ source: 180, handlerOrThrow: true, resultOrError: 180 },
			{ source: 181, handlerOrThrow: true, resultOrError: 'error' },
			{ source: -180, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NaN, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },

			// Delegate invalid values to a caller-provided handler.
			{ source: 90, handlerOrThrow: overflowHandler, resultOrError: 90 as degrees180 },
			{ source: 181, handlerOrThrow: overflowHandler, resultOrError: 181 as degrees180, shouldHandled: true },
			{ source: -180, handlerOrThrow: overflowHandler, resultOrError: -180 as degrees180, shouldHandled: true },
			{ source: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
		];

		const testMethod = jest.fn(asDegrees180);

		it.each(testCases)(
			`source '$source' should resolve to '$resultOrError'`,
			({ source, handlerOrThrow, resultOrError, shouldHandled }) => {
				resolveTestResult(testMethod, source, handlerOrThrow, resultOrError, shouldHandled);
			}
		);
	});

	describe('asDegrees360 cast utility', () => {

		const overflowHandler:OverflowHandler<degrees360> = jest.fn(
			(source:number):degrees360 => source as degrees360
		);
		const testCases:TestCase<degrees360>[] = [
			// Default flow: normalize angles into the range [0 .. 360).
			{ source: 0, resultOrError: 0 },
			{ source: 45.5, resultOrError: 45.5 as degrees360 },
			{ source: 359.999, resultOrError: 359.999 as degrees360 },
			{ source: 360, resultOrError: 0 },
			{ source: 360.5, resultOrError: 0.5 as degrees360 },
			{ source: 721, resultOrError: 1 as degrees360 },
			{ source: -1, resultOrError: 359 as degrees360 },
			{ source: -360, resultOrError: -0 as degrees360 },
			{ source: -0.5, resultOrError: 359.5 as degrees360 },
			{ source: -721, resultOrError: 359 as degrees360 },
			{ source: Number.NaN, resultOrError: 0 },
			{ source: Number.POSITIVE_INFINITY, resultOrError: 0 },
			{ source: Number.NEGATIVE_INFINITY, resultOrError: 0 },

			// Throw on invalid input or values outside the target range.
			{ source: 359, handlerOrThrow: true, resultOrError: 359 as degrees360 },
			{ source: 360, handlerOrThrow: true, resultOrError: 'error' },
			{ source: -1, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NaN, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },

			// Delegate invalid values to a caller-provided handler.
			{ source: 90, handlerOrThrow: overflowHandler, resultOrError: 90 as degrees360 },
			{ source: 360, handlerOrThrow: overflowHandler, resultOrError: 360 as degrees360, shouldHandled: true },
			{ source: -1, handlerOrThrow: overflowHandler, resultOrError: -1 as degrees360, shouldHandled: true },
			{ source: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
		];

		const testMethod = jest.fn(asDegrees360);

		it.each(testCases)(
			`source '$source' should resolve to '$resultOrError'`,
			({ source, handlerOrThrow, resultOrError, shouldHandled }) => {
				resolveTestResult(testMethod, source, handlerOrThrow, resultOrError, shouldHandled);
			}
		);
	});

	describe('asDegrees cast utility', () => {

		const overflowHandler:OverflowHandler<degrees> = jest.fn(
			(source:number):degrees => source as degrees
		);
		const testCases:TestCase<degrees>[] = [
			{ source: 45, resultOrError: 45 },
			{ source: 45.5, resultOrError: 45.5 as degrees },
			{ source: -360.25, resultOrError: -360.25 as degrees },
			{ source: Number.NaN, resultOrError: 0 },
			{ source: Number.POSITIVE_INFINITY, resultOrError: 0 },
			{ source: Number.NEGATIVE_INFINITY, resultOrError: 0 },

			{ source: 45, handlerOrThrow: true, resultOrError: 45 },
			{ source: Number.NaN, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },

			{ source: 45, handlerOrThrow: overflowHandler, resultOrError: 45 as degrees },
			{ source: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
		];

		const testMethod = jest.fn(asDegrees);

		it.each(testCases)(
			`source '$source' should resolve to '$resultOrError'`,
			({ source, handlerOrThrow, resultOrError, shouldHandled }) => {
				resolveTestResult(testMethod, source, handlerOrThrow, resultOrError, shouldHandled);
			}
		);
	});

	describe('asRadians cast utility', () => {

		const overflowHandler:OverflowHandler<radians> = jest.fn(
			(source:number):radians => source as radians
		);
		const twoPi = Math.PI * 2;
		const testCases:TestCase<radians>[] = [
			// Default flow: normalize angles into the range (-2*PI .. 2*PI).
			{ source: 0, resultOrError: 0 },
			{ source: Math.PI, resultOrError: Math.PI as radians },
			{ source: 0.25, resultOrError: 0.25 as radians },
			{ source: twoPi, resultOrError: 0 },
			{ source: twoPi + 0.25, resultOrError: 0.25 as radians },
			{ source: twoPi * 2 + 0.5, resultOrError: 0.5 as radians },
			{ source: -twoPi - 0.25, resultOrError: -0.25 as radians },
			{ source: -twoPi * 2 - 0.5, resultOrError: -0.5 as radians },
			{ source: -twoPi - 0.5, resultOrError: -0.5 as radians },
			{ source: Number.NaN, resultOrError: 0 },
			{ source: Number.POSITIVE_INFINITY, resultOrError: 0 },
			{ source: Number.NEGATIVE_INFINITY, resultOrError: 0 },

			// Throw on invalid input or values outside the target range.
			{ source: Math.PI, handlerOrThrow: true, resultOrError: Math.PI as radians },
			{ source: twoPi, handlerOrThrow: true, resultOrError: 'error' },
			{ source: -twoPi, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NaN, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: true, resultOrError: 'error' },

			// Delegate invalid values to a caller-provided handler.
			{ source: 0, handlerOrThrow: overflowHandler, resultOrError: 0 },
			{ source: twoPi, handlerOrThrow: overflowHandler, resultOrError: twoPi as radians, shouldHandled: true },
			{ source: -twoPi, handlerOrThrow: overflowHandler, resultOrError: -twoPi as radians, shouldHandled: true },
			{ source: Number.NaN, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.POSITIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
			{ source: Number.NEGATIVE_INFINITY, handlerOrThrow: overflowHandler, shouldHandled: true },
		];

		const testMethod = jest.fn(asRadians);

		it.each(testCases)(
			`source '$source' should resolve to '$resultOrError'`,
			({ source, handlerOrThrow, resultOrError, shouldHandled }) => {
				resolveTestResult(testMethod, source, handlerOrThrow, resultOrError, shouldHandled);
			}
		);
	});

	describe('angle arithmetic with fractional values', () => {

		it('adds and subtracts fractional degrees180 values', () => {
			expect(plusDegrees180(45.5 as degrees180, 0.25)).toEqual(45.75);
			expect(minusDegrees180(45.5 as degrees180, 0.25)).toEqual(45.25);
		});

		it('adds and subtracts fractional degrees360 values across the boundary', () => {
			expect(plusDegrees360(359.5 as degrees360, 0.75)).toEqual(0.25);
			expect(minusDegrees360(0.25 as degrees360, 0.5)).toEqual(359.75);
		});

		it('adds and subtracts fractional degrees values', () => {
			expect(plusDegrees(45.5 as degrees, 0.25)).toEqual(45.75);
			expect(minusDegrees(45.5 as degrees, 0.25)).toEqual(45.25);
		});

		it('adds and subtracts fractional radians', () => {
			expect(plusRadians(Math.PI as radians, 0.25)).toEqual(Math.PI + 0.25);
			expect(minusRadians(Math.PI as radians, 0.25)).toEqual(Math.PI - 0.25);
		});
	});

	describe('angle arithmetic with non-finite operands', () => {

		const nonFiniteOperands = [
			Number.NaN,
			Number.POSITIVE_INFINITY,
			Number.NEGATIVE_INFINITY,
		];

		describe('plusDegrees180', () => {

			const testMethod = jest.fn(plusDegrees180);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees180, operand)
			);
		});

		describe('minusDegrees180', () => {

			const testMethod = jest.fn(minusDegrees180);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees180, operand)
			);
		});

		describe('plusDegrees360', () => {

			const testMethod = jest.fn(plusDegrees360);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees360, operand)
			);
		});

		describe('minusDegrees360', () => {

			const testMethod = jest.fn(minusDegrees360);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees360, operand)
			);
		});

		describe('plusDegrees', () => {

			const testMethod = jest.fn(plusDegrees);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees, operand)
			);
		});

		describe('minusDegrees', () => {

			const testMethod = jest.fn(minusDegrees);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, 45 as degrees, operand)
			);
		});

		describe('plusRadians', () => {

			const testMethod = jest.fn(plusRadians);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, Math.PI as radians, operand)
			);
		});

		describe('minusRadians', () => {

			const testMethod = jest.fn(minusRadians);

			it.each(nonFiniteOperands)(
				`operand %p should preserve the source, throw, or call the handler`,
				(operand:number) => resolveNonFiniteOperand(testMethod, Math.PI as radians, operand)
			);
		});
	});
});
