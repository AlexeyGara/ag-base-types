// Checks object types, numeric literals and color conversions in the packed declarations.
// Compiled by `pnpm smoke` against each supported type resolution mode.

const plain: PlainObject = { nested: [{ name: 'value', enabled: true }, null] };
const empty: EmptyObject = {};
const something: Something = new Date();
const defined: Defined = Symbol('defined');

// @ts-expect-error A number is not an empty object.
const badEmptyPrimitive: EmptyObject = 1;
// @ts-expect-error An object with an own property is not empty.
const badEmptyRecord: EmptyObject = { value: 1 };
// @ts-expect-error A symbol key with a value also makes the object nonempty.
const badEmptySymbol: EmptyObject = { [Symbol('key')]: true };
// @ts-expect-error An array is not a plain record.
const badPlainArray: PlainObject = [1];
// @ts-expect-error A function is not a plain record value.
const badPlainMethod: PlainObject = { run: () => 1 };
// @ts-expect-error A non-record class instance is not a plain record.
const badPlainDate: PlainObject = something;
// @ts-expect-error A symbol is defined but is outside Something.
const badSomething: Something = defined;
// @ts-expect-error Undefined is excluded from Defined.
const badDefined: Defined = undefined;

void [plain, empty, something, defined, badEmptyPrimitive, badEmptyRecord, badEmptySymbol,
	badPlainArray, badPlainMethod, badPlainDate, badSomething, badDefined];

type AssertNever<T extends never> = T;
type MissingNonnegativeLiterals = AssertNever<Exclude<ratio | percent, numberZeroOrMore>>;
type RemovedLiterals = AssertNever<
	| Extract<uint8, 9>
	| Extract<int8, 9 | -9 | -11 | -12 | -13 | -14>
	| Extract<degrees, 0.001>
	| Extract<ratio, 0.4 | 0.6>
	| Extract<percent, 2>
	| Extract<numberZeroOrMore, 10000 | 100000>
>;

const signedAngles: degrees180[] = [-1, 0.1, 1];
const smallAngle: degrees360 = 0.1;
const red: colorRGB = 0xFF0000;
const argbRed: colorARGB = 0xFFFF0000;
const rgbaRed: colorRGBA = 0xFF0000FF;
declare const colors: Global;
// @ts-expect-error An RGB result needs explicit conversion to ARGB.
const mixedColor: colorARGB = colors.asColorRGB(red);
void [signedAngles, smallAngle, argbRed, rgbaRed, mixedColor];
