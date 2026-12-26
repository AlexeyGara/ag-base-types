// Calls every documented utility on the supplied initialized object.
// Run through `pnpm smoke`; global-functions.json is generated from global.d.ts.

const assert = require('node:assert/strict');
const expectedFunctions = require('./global-functions.json');

module.exports = function checkApi(api) {
	if (api !== globalThis) {
		for (const name of expectedFunctions) {
			assert.equal(name in globalThis, false, name + ' must stay local before registration');
		}
	}
	const called = new Set();
	const check = (name, args, expected) => {
		assert.equal(typeof api[name], 'function', `${name} must be installed`);
		const result = api[name](...args);
		assert.deepEqual(result, expected, name);
		called.add(name);
		return result;
	};

	for (const suffix of [
		'PInt4', 'PInt8', 'PInt16', 'PInt32', 'PInt',
		'UInt4', 'UInt8', 'UInt16', 'UInt32', 'UInt', 'UIntNot0',
		'Int4', 'Int8', 'Int16', 'Int32', 'Int',
	]) {
		check(`as${suffix}`, [3.7], 3);
		check(`plus${suffix}`, [3, 2], 5);
		check(`minus${suffix}`, [5, 2], 3);
	}

	check('asGreater0', [-1], 1);
	check('as0orGreater', [-1], 0);
	for (const [suffix, input, normalized] of [
		['Degrees180', 190, -170],
		['Degrees360', -90, 270],
		['Degrees', 540, 540],
		['Radians', Math.PI * 3, Math.PI],
	]) {
		check(`as${suffix}`, [input], normalized);
		check(`plus${suffix}`, [1, 0.5], 1.5);
		check(`minus${suffix}`, [1, 0.5], 0.5);
	}

	const rgb = 0xff0000;
	const argb = 0x80ff0000;
	const rgba = 0xff000080;
	check('asColorRGB', [rgb], rgb);
	check('asColorARGB', [argb], argb);
	check('asColorRGBA', [rgba], rgba);
	check('colorToARGB', [rgb, 0.5], argb);
	check('colorToRGBA', [rgb, 0.5], rgba);
	check('colorFromARGB', [argb], rgb);
	check('colorFromRGBA', [rgba], rgb);

	for (const [suffix, max] of [
		['Ratio', 1], ['Alpha', 1], ['Percent', 100], ['Alpha100', 100],
	]) {
		const half = max / 2;
		const quarter = max / 4;
		check(`as${suffix}`, [max + 1], max);
		check(`add${suffix}`, [half, half], quarter);
		check(`remove${suffix}`, [quarter, half], half);
		check(`multiply${suffix}`, [half, 2], max);
		if (suffix !== 'Ratio') {
			check(`plus${suffix}`, [quarter, quarter], half);
			check(`minus${suffix}`, [half, quarter], quarter);
		}
	}
	check('roundPercent', [42.6], 43);
	check('asDefault', [0, 7], 7);
	check('isDefined', [''], false);
	check('isDefinedAs', [1], true);
	check('notDefined', [Number.NaN], true);
	check('isAFunction', [() => 1], true);
	check('notAFunction', [7], true);
	check('isArray', [[7]], true);
	const extended = check('extArray', [1, 2], [1, 2]);
	assert.equal(extended.first(), 1);
	assert.equal(extended.last(), 2);
	check('isExist', [[1, 2], 2], true);
	check('isExist', [new Map([[1, 'one']]), 1], true);
	check('notExist', [[1, 2], 3], true);
	check('notExist', [new Map([[1, 'one']]), 2], true);
	assert.deepEqual([...called].sort(), expectedFunctions);
};
