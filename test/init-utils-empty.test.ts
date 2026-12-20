/*
 * Tests the Empty type values against the runtime utility guards.
 * Initializes helpers on globalThis; run with `pnpm test`.
 */

// eslint-disable-next-line no-restricted-imports
import init from '../init';

init(globalThis);

describe('Empty utility values', () => {

	it('uses the fallback for zero and the empty string', () => {
		expect(asDefault<number>(0, 7)).toBe(7);
		expect(asDefault<string>('', 'fallback')).toBe('fallback');
	});

	it('treats zero and the empty string as undefined values', () => {
		expect(isDefined(0)).toBe(false);
		expect(isDefined('')).toBe(false);
		expect(isDefinedAs(0)).toBe(false);
		expect(isDefinedAs('')).toBe(false);
		expect(notDefined(0)).toBe(true);
		expect(notDefined('')).toBe(true);
	});
});
