/*
 * Copyright © 2026 Alexey Gara
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-numeric.test.ts
 * Path: test/
 * Author: alexeygara
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Numeric types', () => {

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('asGreater0 cast utility', () => {

		it('defaults non-positive and NaN values to 1 and preserves positive values', () => {
			expect(asGreater0(Number.NaN)).toBe(1);
			expect(asGreater0(0)).toBe(1);
			expect(asGreater0(-5)).toBe(1);
			expect(asGreater0(-Infinity)).toBe(1);
			expect(asGreater0(0.5)).toBe(0.5);
			expect(asGreater0(Infinity)).toBe(Infinity);
		});

		it('throws for NaN and non-positive values when requested', () => {
			expect(() => asGreater0(Number.NaN, true)).toThrow();
			expect(() => asGreater0(0, true)).toThrow();
			expect(() => asGreater0(-5, true)).toThrow();
			expect(() => asGreater0(-Infinity, true)).toThrow();
			expect(asGreater0(0.5, true)).toBe(0.5);
			expect(asGreater0(Infinity, true)).toBe(Infinity);
		});

		it('delegates NaN and non-positive values to a callback', () => {
			const overflowHandler = jest.fn((source:number):numberMoreZero => {
				return source as numberMoreZero;
			});

			expect(asGreater0(Number.NaN, overflowHandler)).toBe(Number.NaN);
			expect(asGreater0(0, overflowHandler)).toBe(0);
			expect(asGreater0(-5, overflowHandler)).toBe(-5);
			expect(asGreater0(-Infinity, overflowHandler)).toBe(-Infinity);
			expect(asGreater0(0.5, overflowHandler)).toBe(0.5);
			expect(asGreater0(Infinity, overflowHandler)).toBe(Infinity);
			expect(overflowHandler).toHaveBeenCalledTimes(4);
			expect(overflowHandler).toHaveBeenNthCalledWith(1, Number.NaN);
			expect(overflowHandler).toHaveBeenNthCalledWith(2, 0);
			expect(overflowHandler).toHaveBeenNthCalledWith(3, -5);
			expect(overflowHandler).toHaveBeenNthCalledWith(4, -Infinity);
		});
	});

	describe('as0orGreater cast utility', () => {

		it('defaults negative and NaN values to 0 and preserves non-negative values', () => {
			expect(as0orGreater(Number.NaN)).toBe(0);
			expect(as0orGreater(-1)).toBe(0);
			expect(as0orGreater(-Infinity)).toBe(0);
			expect(as0orGreater(0)).toBe(0);
			expect(as0orGreater(0.5)).toBe(0.5);
			expect(as0orGreater(Infinity)).toBe(Infinity);
		});

		it('throws for NaN and negative values when requested', () => {
			expect(() => as0orGreater(Number.NaN, true)).toThrow();
			expect(() => as0orGreater(-1, true)).toThrow();
			expect(() => as0orGreater(-Infinity, true)).toThrow();
			expect(as0orGreater(0, true)).toBe(0);
			expect(as0orGreater(0.5, true)).toBe(0.5);
			expect(as0orGreater(Infinity, true)).toBe(Infinity);
		});

		it('delegates NaN and negative values to a callback', () => {
			const overflowHandler = jest.fn((source:number):numberZeroOrMore => {
				return source as numberZeroOrMore;
			});

			expect(as0orGreater(Number.NaN, overflowHandler)).toBe(Number.NaN);
			expect(as0orGreater(-1, overflowHandler)).toBe(-1);
			expect(as0orGreater(-Infinity, overflowHandler)).toBe(-Infinity);
			expect(as0orGreater(0, overflowHandler)).toBe(0);
			expect(as0orGreater(0.5, overflowHandler)).toBe(0.5);
			expect(as0orGreater(Infinity, overflowHandler)).toBe(Infinity);
			expect(overflowHandler).toHaveBeenCalledTimes(3);
			expect(overflowHandler).toHaveBeenNthCalledWith(1, Number.NaN);
			expect(overflowHandler).toHaveBeenNthCalledWith(2, -1);
			expect(overflowHandler).toHaveBeenNthCalledWith(3, -Infinity);
		});
	});
});
