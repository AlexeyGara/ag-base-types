// Checks that the packed declarations distinguish records, empty objects, and defined values.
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
