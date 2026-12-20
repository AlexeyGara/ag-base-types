// Tests value, function, array, and membership helpers, including the Array fallbacks.
// Initializes globals in Jest's test environment. Run with `pnpm test test/init-utils.test.ts`.

/*
 * Copyright © 2026 Alexey Gara
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-utils.test.ts
 * Path: test/
 * Author: alexeygara
 */

type InitUtilities = (target:Global) => void;

let initUtilities:InitUtilities | undefined;

beforeAll(() => {
	const globalWithNotAFunction = globalThis as typeof globalThis & {
		notAFunction:(func:unknown) => boolean;
	};
	globalWithNotAFunction.notAFunction = (func:unknown):boolean => typeof func !== 'function';

	Object.defineProperty(Array, 'isArray', {
		value: undefined,
		writable: true,
		configurable: true,
	});
	Reflect.deleteProperty(Array.prototype, 'last');
	Object.defineProperty(Array.prototype, 'first', {
		value: ():string => 'existing first method',
		writable: true,
		configurable: true,
	});

	jest.isolateModules(() => {
		initUtilities = jest.requireActual<{ init_utils:InitUtilities }>('../init-utils').init_utils;
	});

	// The first load installs the missing Array.isArray fallback and last(),
	// while preserving an existing function-valued first().
	expect(Array.isArray([1, 2])).toBe(true);
	expect(Array.isArray({})).toBe(false);
	expect(([1, 2] as ExtArray<number>).last()).toBe(2);

	// Reload with a present but non-function first() to exercise that branch.
	Object.defineProperty(Array.prototype, 'first', {
		value: undefined,
		writable: true,
		configurable: true,
	});
	jest.isolateModules(() => {
		initUtilities = jest.requireActual<{ init_utils:InitUtilities }>('../init-utils').init_utils;
	});

	if(!initUtilities) {
		throw new Error('The utilities module did not load.');
	}
	initUtilities(globalThis as unknown as Global);
});

describe('General utility functions', () => {

	describe('asDefault', () => {

		it('returns the fallback for null, undefined, and non-finite numbers', () => {
			expect(asDefault<number>(null, 7)).toBe(7);
			expect(asDefault<number>(undefined, 7)).toBe(7);
			expect(asDefault<number>(Number.NaN, 7)).toBe(7);
			expect(asDefault<number>(Number.POSITIVE_INFINITY, 7)).toBe(7);
			expect(asDefault<number>(Number.NEGATIVE_INFINITY, 7)).toBe(7);
		});

		it('preserves non-empty strings and finite nonzero numbers', () => {
			expect(asDefault<string>('value', 'fallback')).toBe('value');
			expect(asDefault<number>(-2.5, 7)).toBe(-2.5);
		});
	});

	describe('defined-value guards', () => {

		it('recognizes defined values and rejects null, undefined, and NaN', () => {
			expect(isDefined('value')).toBe(true);
			expect(isDefined(null)).toBe(false);
			expect(isDefined(undefined)).toBe(false);
			expect(isDefined(Number.NaN)).toBe(false);

			expect(isDefinedAs('value')).toBe(true);
			expect(isDefinedAs(null)).toBe(false);
			expect(isDefinedAs(undefined)).toBe(false);
			expect(isDefinedAs(Number.NaN)).toBe(false);
		});

		it('recognizes undefined values and rejects ordinary defined values', () => {
			expect(notDefined(Number.NaN)).toBe(true);
			expect(notDefined(null)).toBe(true);
			expect(notDefined(undefined)).toBe(true);
			expect(notDefined('value')).toBe(false);
		});
	});

	describe('function and array guards', () => {

		it('distinguishes functions from non-functions', () => {
			const func = ():number => 1;
			expect(isAFunction(func)).toBe(true);
			expect(isAFunction(undefined)).toBe(false);
			expect(notAFunction(func)).toBe(false);
			expect(notAFunction(null)).toBe(true);
		});

		it('recognizes arrays and rejects non-arrays', () => {
			expect(isArray([1, 2])).toBe(true);
			expect(isArray('value')).toBe(false);
			expect(isArray(null)).toBe(false);
		});

		it('wraps scalar values and preserves array values as extended arrays', () => {
			const fromValues = extArray(1, 2, 3);
			expect(fromValues).toEqual([1, 2, 3]);
			expect(fromValues.first()).toBe(1);
			expect(fromValues.last()).toBe(3);

			const sourceArray = [4, 5];
			const fromArray = extArray(sourceArray);
			expect(fromArray).toBe(sourceArray);
			expect(fromArray.first()).toBe(4);
			expect(fromArray.last()).toBe(5);

			const emptyArray = extArray<number>([]);
			expect(emptyArray.first()).toBeUndefined();
			expect(emptyArray.last()).toBeUndefined();
		});
	});

	describe('isExist and notExist', () => {

		const values = [1, 2];
		const valueMap = new Map<number, string>([[1, 'one'], [2, 'two']]);

		it('checks array and Map membership', () => {
			expect(isExist(values, 2)).toBe(true);
			expect(isExist(values, 3)).toBe(false);
			expect(isExist(valueMap, 1)).toBe(true);
			expect(isExist(valueMap, 3)).toBe(false);

			expect(notExist(values, 2)).toBe(false);
			expect(notExist(values, 3)).toBe(true);
			expect(notExist(valueMap, 1)).toBe(false);
			expect(notExist(valueMap, 3)).toBe(true);
		});

		it('handles missing sources, non-object sources, and empty search values', () => {
			expect(isExist(null as unknown as Array<number>, 1)).toBe(false);
			expect(isExist(undefined as unknown as Array<number>, 1)).toBe(false);
			expect(isExist(5 as unknown as Array<number>, 1)).toBe(false);
			expect(isExist(values, Number.NaN)).toBe(false);
			expect(isExist(values, null as unknown as number)).toBe(false);
			expect(isExist(values, undefined as unknown as number)).toBe(false);

			expect(notExist(null as unknown as Array<number>, 1)).toBe(true);
			expect(notExist(undefined as unknown as Array<number>, 1)).toBe(true);
			expect(notExist(5 as unknown as Array<number>, 1)).toBe(true);
			expect(notExist(values, Number.NaN)).toBe(true);
			expect(notExist(values, null as unknown as number)).toBe(true);
			expect(notExist(values, undefined as unknown as number)).toBe(true);
		});
	});
});
