/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Types-and-Utils
 * File: global.d.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-04-25 00:51
 */

// ---- BASIC TYPES & UTILS ---> [

// extended boolean types:
/** Accepted representations of true: the boolean, the string "true", the number 1, and the string "1". */
type ExtBooleanTrue = true | "true" | 1 | "1";
/** Accepted representations of false: the boolean, the string "false", the number 0, and the string "0". */
type ExtBooleanFalse = false | "false" | 0 | "0";
/** A boolean or one of its supported string and numeric representations. */
type ExtBoolean = boolean | ExtBooleanTrue | ExtBooleanFalse;

// math types:
/** The number π in radians, corresponding to 180 degrees. */
type Pi = 				3.141592653589793;
/** The number −π in radians, corresponding to −180 degrees. */
type NegativePi = 		-3.141592653589793;
/** The number π/2 in radians, corresponding to 90 degrees. */
type HalfPi = 			1.5707963267948966;
/** The number −π/2 in radians, corresponding to −90 degrees. */
type NegativeHalfPi = 	-1.5707963267948966;
/** The number 2π in radians, corresponding to one full turn. */
type DoublePi = 		6.283185307179586;

// extended numeric types:
/** An integer in the runtime range 0 to 7. Use {@link asPInt4} for values beyond the literals enumerated by this type. */
type pint4 = 			0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** An integer in the runtime range 0 to 127. Use {@link asPInt8} for values beyond the literals enumerated by this type. */
type pint8 = 			pint4 | 8 | 10 | 16 | 32 | 64 | 100 | /*127*/0x7F;
/** An integer in the runtime range 0 to 32,767. Use {@link asPInt16} for values beyond the literals enumerated by this type. */
type pint16 = 			pint8 | 128 | 256 | 512 | 1024 | 1000 | 2048 | 4096 | 8192 | 10000 | 16384 | /*32767*/0x7FFF;
/** An integer in the runtime range 0 to 2³¹ − 1. Use {@link asPInt32} for values beyond the literals enumerated by this type. */
type pint32 = 			pint16 | 32768 | 65536 | 100000 | 1000000 | /*2147483647*/0x7FFFFFFF;
/** An integer in the runtime range 0 to Number.MAX_SAFE_INTEGER. Use {@link asPInt} for values beyond the literals enumerated by this type. */
type pint = 			pint32 | 2147483648 | /*9223372036854775807*/ 9007199254740991;
/** An integer in the runtime range 0 to 15. Use {@link asUInt4} for values beyond the literals enumerated by this type. */
type uint4 = 			pint4 | 8 | 10 | /*15*/0xF;
/** An integer in the runtime range 0 to 255. Use {@link asUInt8} for values beyond the literals enumerated by this type. */
type uint8 = 			uint4 | pint8 | /*255*/0xFF;
/** An integer in the runtime range 0 to 65,535. Use {@link asUInt16} for values beyond the literals enumerated by this type. */
type uint16 = 			uint8 | pint16 | /*65535*/0xFFFF;
/** An integer in the runtime range 0 to 2³² − 1. Use {@link asUInt32} for values beyond the literals enumerated by this type. */
type uint32 = 			uint16 | pint32 | /*4294967295*/0xFFFFFFFF;
/** An integer in the runtime range 0 to Number.MAX_SAFE_INTEGER. Use {@link asUInt} for values beyond the literals enumerated by this type. */
type uint = 			uint32 | pint | /*18446744073709551615*/ 9007199254740991;
/** An integer in the runtime range −8 to 7. Use {@link asInt4} for values beyond the literals enumerated by this type. */
type int4 = 			pint4 | -1 | -2 | -3 | -4 | -5 | -6 | -7 | -8;
/** An integer in the runtime range −128 to 127. Use {@link asInt8} for values beyond the literals enumerated by this type. */
type int8 = 			uint4 | int4 | pint8 | -10 | /*-15*/-0xF | -100 | /*-128*/-0x80;
/** An integer in the runtime range −32,768 to 32,767. Use {@link asInt16} for values beyond the literals enumerated by this type. */
type int16 = 			uint8 | int8 | pint16 | -128 | -256 | -512 | -1024 | -1000 | -2048 | -4096 | -8192 | -10000 | -16384 | /*-32768*/-0x8000;
/** An integer in the runtime range −2³¹ to 2³¹ − 1. Use {@link asInt32} for values beyond the literals enumerated by this type. */
type int32 = 			uint16 | int16 | pint32 | -32768 | -65536 | -100000 | -1000000 | /*-2147483648*/-0x80000000;
/** An integer in the runtime range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER. Use {@link asInt} for values beyond the literals enumerated by this type. */
type int = 				uint32 | int32 | pint | /*-9223372036854775808*/ -9007199254740991;
/** A degree angle normalized to (−180.0, 180.0]. The union lists representative literals; use {@link asDegrees180} for other values. */
type degrees180 = 		0 | 0.1 | 1 | 45 | 90 | 135 | 180 | -1 | -45 | -90 | -135 | -179.999;
/** A degree angle normalized to [0.0, 360.0). The union lists representative literals; use {@link asDegrees360} for other values. */
type degrees360 = 		0 | 0.1 | 45 | 90 | 135 | 180 | 225 | 270 | 315 | 359.999;
/** A finite degree angle with no wrapping range. The union lists representative literals; use {@link asDegrees} for other values. */
type degrees = 			degrees180 | degrees360 | 360 | 450 | -180 | -360 | -450;
/** A radian angle whose runtime range is (−2π, 2π). The union lists representative literals; use {@link asRadians} to normalize a number. */
type radians = 			0 | HalfPi | Pi | DoublePi | NegativeHalfPi | NegativePi;
/** A packed unsigned 24-bit RGB color with red in the most significant byte. Use {@link asColorRGB} for numbers outside the representative literal union. */
type colorRGB = 		uint16 | int16 | 0x000000 | 0xFFFFFF | 0xFFFF00 | 0xFF00FF | 0x00FFFF | 0xFF0000 | 0x00FF00 | 0x0000FF;
/** A packed unsigned 32-bit color with alpha in the most significant byte, followed by red, green, and blue. See {@link asColorARGB}. */
type colorARGB = 		uint32 | int32 | 0xFF000000 | 0xFFFFFFFF | 0x00000000 | 0x00FFFFFF | 0xFFFFFF00 | 0xFF00FFFF | 0xFFFF00FF | 0xFFFF0000 | 0xFF00FF00 | 0xFF0000FF;
/** A packed unsigned 32-bit color with red, green, blue, and alpha in byte order from most to least significant. See {@link asColorRGBA}. */
type colorRGBA = 		uint32 | int32 | 0x000000FF | 0xFFFFFFFF | 0x00000000 | 0xFFFFFF00 | 0xFF0000FF | 0x00FF00FF | 0x0000FFFF |	0xFF000000 | 0x00FF0000 | 0x0000FF00;
/** A dimensionless factor from 0.0 to 1.0. The union lists representative literals; use {@link asRatio} for arbitrary numbers. */
type ratio = 			0 | 0.1 | 0.2 | 0.25 | 0.3 | 0.5 | 0.7 | 0.75 | 0.8 | 0.9 | 1.0;
/** Opacity from 0.0 (transparent) to 1.0 (opaque). An alias of {@link ratio}; use {@link asAlpha} to normalize a number. */
type alpha = 			ratio;
/** A percentage from 0.0 to 100.0. The union lists representative literals; use {@link asPercent} for arbitrary numbers. */
type percent = 			0 | 0.1 | 1 | 5 | 10 | 15 | 20 | 25 | 30 | 50 | 75 | 80 | 90 | 99.9 | 100;
/** Opacity from 0.0 (transparent) to 100.0 (opaque). An alias of {@link percent}; see {@link asAlpha100}. */
type alpha100 = 		percent;
/** An unsigned integer strictly above zero and no larger than Number.MAX_SAFE_INTEGER. See {@link asUIntNot0}. */
type uintMoreZero = 	Exclude<uint, 0>;
/** A representative union for positive numbers. {@link asGreater0} maps nonpositive values and NaN to 1 and preserves positive infinity. */
type numberMoreZero = 	0.1 | 0.25 | 0.3 | 0.5 | 0.7 | 0.75 | 0.9 | 1.0 | 1.1 | 1.5 | 2 | 10 | 100 | 1000;
/**
 * A representative union for nonnegative numbers.
 * The explicit `0` keeps zero valid even if {@link ratio} and {@link percent} later exclude it.
 * {@link as0orGreater} maps negative values and NaN to 0 and preserves positive infinity.
 */
type numberZeroOrMore = numberMoreZero | 0 | ratio | percent;
/** A representative union of the library’s integer literals. See {@link asInt} for a signed runtime conversion. */
type integer = 			uint | int | uintMoreZero;
/** A representative union of integer and nonnegative fractional literals. */
type numeric = 			integer | numberMoreZero | numberZeroOrMore;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPInt(source:pint, increment:number, handleOverflowOrThrowError?:true | ((source:pint, increasingBy:number) => pint)):pint;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPInt(source:pint, decrement:number, handleOverflowOrThrowError?:true | ((source:pint, decreasingBy:number) => pint)):pint;
/**
 * Converts a number to an integer in the range 0 to Number.MAX_SAFE_INTEGER. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint)):pint;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 7.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPInt4(source:pint4, increment:number, handleOverflowOrThrowError?:true | ((source:pint4, increasingBy:number) => pint4)):pint4;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 7.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPInt4(source:pint4, decrement:number, handleOverflowOrThrowError?:true | ((source:pint4, decreasingBy:number) => pint4)):pint4;
/**
 * Converts a number to an integer in the range 0 to 7. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint4)):pint4;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 127.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPInt8(source:pint8, increment:number, handleOverflowOrThrowError?:true | ((source:pint8, increasingBy:number) => pint8)):pint8;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 127.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPInt8(source:pint8, decrement:number, handleOverflowOrThrowError?:true | ((source:pint8, decreasingBy:number) => pint8)):pint8;
/**
 * Converts a number to an integer in the range 0 to 127. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint8)):pint8;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 32,767.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPInt16(source:pint16, increment:number, handleOverflowOrThrowError?:true | ((source:pint16, increasingBy:number) => pint16)):pint16;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 32,767.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPInt16(source:pint16, decrement:number, handleOverflowOrThrowError?:true | ((source:pint16, decreasingBy:number) => pint16)):pint16;
/**
 * Converts a number to an integer in the range 0 to 32,767. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint16)):pint16;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 2³¹ − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPInt32(source:pint32, increment:number, handleOverflowOrThrowError?:true | ((source:pint32, increasingBy:number) => pint32)):pint32;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 2³¹ − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPInt32(source:pint32, decrement:number, handleOverflowOrThrowError?:true | ((source:pint32, decreasingBy:number) => pint32)):pint32;
/**
 * Converts a number to an integer in the range 0 to 2³¹ − 1. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint32)):pint32;

/**
 * Adds the increment to the source integer and constrains the result to the range 0 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUInt(source:uint, increment:number, handleOverflowOrThrowError?:true | ((source:uint, increasingBy:number) => uint)):uint;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUInt(source:uint, decrement:number, handleOverflowOrThrowError?:true | ((source:uint, decreasingBy:number) => uint)):uint;
/**
 * Converts a number to an integer in the range 0 to Number.MAX_SAFE_INTEGER. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint)):uint;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 15.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUInt4(source:uint4, increment:number, handleOverflowOrThrowError?:true | ((source:uint4, increasingBy:number) => uint4)):uint4;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 15.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUInt4(source:uint4, decrement:number, handleOverflowOrThrowError?:true | ((source:uint4, decreasingBy:number) => uint4)):uint4;
/**
 * Converts a number to an integer in the range 0 to 15. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint4)):uint4;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 255.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUInt8(source:uint8, increment:number, handleOverflowOrThrowError?:true | ((source:uint8, increasingBy:number) => uint8)):uint8;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 255.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUInt8(source:uint8, decrement:number, handleOverflowOrThrowError?:true | ((source:uint8, decreasingBy:number) => uint8)):uint8;
/**
 * Converts a number to an integer in the range 0 to 255. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint8)):uint8;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 65,535.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUInt16(source:uint16, increment:number, handleOverflowOrThrowError?:true | ((source:uint16, increasingBy:number) => uint16)):uint16;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 65,535.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUInt16(source:uint16, decrement:number, handleOverflowOrThrowError?:true | ((source:uint16, decreasingBy:number) => uint16)):uint16;
/**
 * Converts a number to an integer in the range 0 to 65,535. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint16)):uint16;
/**
 * Adds the increment to the source integer and constrains the result to the range 0 to 2³² − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUInt32(source:uint32, increment:number, handleOverflowOrThrowError?:true | ((source:uint32, increasingBy:number) => uint32)):uint32;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 0 to 2³² − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUInt32(source:uint32, decrement:number, handleOverflowOrThrowError?:true | ((source:uint32, decreasingBy:number) => uint32)):uint32;
/**
 * Converts a number to an integer in the range 0 to 2³² − 1. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint32)):uint32;
/**
 * Adds the increment to the source integer and constrains the result to the range 1 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusUIntNot0(source:uintMoreZero, increment:number, handleOverflowOrThrowError?:true | ((source:uintMoreZero, increasingBy:number) => uintMoreZero)):uintMoreZero;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range 1 to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusUIntNot0(source:uintMoreZero, decrement:number, handleOverflowOrThrowError?:true | ((source:uintMoreZero, decreasingBy:number) => uintMoreZero)):uintMoreZero;
/**
 * Converts a number to an integer in the range 1 to Number.MAX_SAFE_INTEGER. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asUIntNot0(source:number, handleOverflowOrThrowError?:true | ((source:number) => uintMoreZero)):uintMoreZero;

/**
 * Adds the increment to the source integer and constrains the result to the range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusInt(source:int, increment:number, handleOverflowOrThrowError?:true | ((source:int, increasingBy:number) => int)):int;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusInt(source:int, decrement:number, handleOverflowOrThrowError?:true | ((source:int, decreasingBy:number) => int)):int;
/**
 * Converts a number to an integer in the range Number.MIN_SAFE_INTEGER to Number.MAX_SAFE_INTEGER. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => int)):int;
/**
 * Adds the increment to the source integer and constrains the result to the range −8 to 7.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusInt4(source:int4, increment:number, handleOverflowOrThrowError?:true | ((source:int4, increasingBy:number) => int4)):int4;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range −8 to 7.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusInt4(source:int4, decrement:number, handleOverflowOrThrowError?:true | ((source:int4, decreasingBy:number) => int4)):int4;
/**
 * Converts a number to an integer in the range −8 to 7. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => int4)):int4;
/**
 * Adds the increment to the source integer and constrains the result to the range −128 to 127.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusInt8(source:int8, increment:number, handleOverflowOrThrowError?:true | ((source:int8, increasingBy:number) => int8)):int8;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range −128 to 127.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusInt8(source:int8, decrement:number, handleOverflowOrThrowError?:true | ((source:int8, decreasingBy:number) => int8)):int8;
/**
 * Converts a number to an integer in the range −128 to 127. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => int8)):int8;
/**
 * Adds the increment to the source integer and constrains the result to the range −32,768 to 32,767.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusInt16(source:int16, increment:number, handleOverflowOrThrowError?:true | ((source:int16, increasingBy:number) => int16)):int16;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range −32,768 to 32,767.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusInt16(source:int16, decrement:number, handleOverflowOrThrowError?:true | ((source:int16, decreasingBy:number) => int16)):int16;
/**
 * Converts a number to an integer in the range −32,768 to 32,767. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => int16)):int16;
/**
 * Adds the increment to the source integer and constrains the result to the range −2³¹ to 2³¹ − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusInt32(source:int32, increment:number, handleOverflowOrThrowError?:true | ((source:int32, increasingBy:number) => int32)):int32;
/**
 * Subtracts the decrement from the source integer and constrains the result to the range −2³¹ to 2³¹ − 1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusInt32(source:int32, decrement:number, handleOverflowOrThrowError?:true | ((source:int32, decreasingBy:number) => int32)):int32;
/**
 * Converts a number to an integer in the range −2³¹ to 2³¹ − 1. By default, truncates fractions and clamps out-of-range values.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => int32)):int32;

/**
 * Preserves positive values, including positive infinity. By default, returns 1 for NaN, zero, or negative inputs.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asGreater0(source:number, handleOverflowOrThrowError?:true | ((source:number) => numberMoreZero)):numberMoreZero;

/**
 * Preserves nonnegative values, including positive infinity. By default, returns 0 for NaN or negative inputs.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function as0orGreater(source:number, handleOverflowOrThrowError?:true | ((source:number) => numberZeroOrMore)):numberZeroOrMore;

/**
 * Converts a number to degrees in (−180, 180]. By default, non-finite inputs become 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asDegrees180(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees180)):degrees180;
/**
 * Adds the increment to the source angle and converts the result to degrees in (−180, 180].
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusDegrees180(source:degrees180, increment:number, handleOverflowOrThrowError?:true | ((source:degrees180, increasingBy:number) => degrees180)):degrees180;
/**
 * Subtracts the decrement from the source angle and converts the result to degrees in (−180, 180].
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusDegrees180(source:degrees180, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees180, decreasingBy:number) => degrees180)):degrees180;

/**
 * Converts a number to degrees in [0, 360). By default, non-finite inputs become 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asDegrees360(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees360)):degrees360;
/**
 * Adds the increment to the source angle and converts the result to degrees in [0, 360).
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusDegrees360(source:degrees360, increment:number, handleOverflowOrThrowError?:true | ((source:degrees360, increasingBy:number) => degrees360)):degrees360;
/**
 * Subtracts the decrement from the source angle and converts the result to degrees in [0, 360).
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusDegrees360(source:degrees360, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees360, decreasingBy:number) => degrees360)):degrees360;

/**
 * Converts a number to degrees with no wrapping. By default, non-finite inputs become 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asDegrees(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees)):degrees;
/**
 * Adds the increment to the source angle and converts the result to degrees with no wrapping.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusDegrees(source:degrees, increment:number, handleOverflowOrThrowError?:true | ((source:degrees, increasingBy:number) => degrees)):degrees;
/**
 * Subtracts the decrement from the source angle and converts the result to degrees with no wrapping.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusDegrees(source:degrees, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees, decreasingBy:number) => degrees)):degrees;

/**
 * Converts a number to radians in (−2π, 2π). By default, non-finite inputs become 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asRadians(source:number, handleOverflowOrThrowError?:true | ((source:number) => radians)):radians;
/**
 * Adds the increment to the source angle and converts the result to radians in (−2π, 2π).
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusRadians(source:radians, increment:number, handleOverflowOrThrowError?:true | ((source:radians, increasingBy:number) => radians)):radians;
/**
 * Subtracts the decrement from the source angle and converts the result to radians in (−2π, 2π).
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusRadians(source:radians, decrement:number, handleOverflowOrThrowError?:true | ((source:radians, decreasingBy:number) => radians)):radians;

/**
 * Converts a number to a packed 24-bit RGB color. By default, truncates fractions, clamps to the unsigned range, and maps NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asColorRGB(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorRGB)):colorRGB;
/** Discards the alpha byte of a packed ARGB color and returns its RGB channels. */
declare function colorFromARGB(source:colorARGB):colorRGB;
/** Discards the alpha byte of a packed RGBA color and returns its RGB channels. */
declare function colorFromRGBA(source:colorRGBA):colorRGB;

/**
 * Converts a number to a packed 32-bit ARGB color. By default, truncates fractions, clamps to the unsigned range, and maps NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asColorARGB(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorARGB)):colorARGB;
/** Adds an alpha byte to a packed RGB color and places it in ARGB order. Opacity defaults to 1 and is rounded to the nearest byte. */
declare function colorToARGB(source:colorRGB, alpha?:alpha):colorARGB;

/**
 * Converts a number to a packed 32-bit RGBA color. By default, truncates fractions, clamps to the unsigned range, and maps NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asColorRGBA(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorRGBA)):colorRGBA;
/** Adds an alpha byte to a packed RGB color and places it in RGBA order. Opacity defaults to 1 and is rounded to the nearest byte. */
declare function colorToRGBA(source:colorRGB, alpha?:alpha):colorRGBA;

/**
 * Converts a number to ratio, clamping to 0–1 by default and mapping NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asRatio(source:number, handleOverflowOrThrowError?:true | ((source:number) => ratio)):ratio;
/** Applies one ratio to another by multiplying the operands. */
declare function addRatio(source:ratio, add:ratio):ratio;
/**
 * Reverses the application of a ratio by multiplying the quotient by 1. The default result stays in 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function removeRatio(source:ratio, remove:ratio, handleOverflowOrThrowError?:true | ((source:ratio, remove:ratio) => ratio)):ratio;
/**
 * Scales the ratio by the numeric multiplier, with the default result constrained to 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function multiplyRatio(source:ratio, multiplier:number, handleOverflowOrThrowError?:true | ((source:ratio, multiplier:number) => ratio)):ratio;

/**
 * Converts a number to opacity, clamping to 0–1 by default and mapping NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asAlpha(source:number, handleOverflowOrThrowError?:true | ((source:number) => alpha)):alpha;
/** Applies one opacity to another by multiplying the operands. */
declare function addAlpha(source:alpha, add:alpha):alpha;
/**
 * Reverses the application of a opacity by multiplying the quotient by 1. The default result stays in 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function removeAlpha(source:alpha, remove:alpha, handleOverflowOrThrowError?:true | ((source:alpha, remove:alpha) => alpha)):alpha;
/**
 * Adds two opacity values, with the default result constrained to 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusAlpha(source:alpha, increment:alpha, handleOverflowOrThrowError?:true | ((source:alpha, increment:alpha) => alpha)):alpha;
/**
 * Subtracts the second opacity from the first, with the default result constrained to 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusAlpha(source:alpha, decrement:alpha, handleOverflowOrThrowError?:true | ((source:alpha, decrement:alpha) => alpha)):alpha;
/**
 * Scales the opacity by the numeric multiplier, with the default result constrained to 0–1.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function multiplyAlpha(source:alpha, multiplier:number, handleOverflowOrThrowError?:true | ((source:alpha, multiplier:number) => alpha)):alpha;

/**
 * Converts a number to percentage, clamping to 0–100 by default and mapping NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asPercent(source:number, handleOverflowOrThrowError?:true | ((source:number) => percent)):percent;
/** Applies one percentage to another by multiplying the operands and dividing by 100. */
declare function addPercent(source:percent, add:percent):percent;
/**
 * Reverses the application of a percentage by multiplying the quotient by 100. The default result stays in 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function removePercent(source:percent, remove:percent, handleOverflowOrThrowError?:true | ((source:percent, remove:percent) => percent)):percent;
/**
 * Adds two percentage values, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusPercent(source:percent, increment:percent, handleOverflowOrThrowError?:true | ((source:percent, increment:percent) => percent)):percent;
/**
 * Subtracts the second percentage from the first, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusPercent(source:percent, decrement:percent, handleOverflowOrThrowError?:true | ((source:percent, decrement:percent) => percent)):percent;
/**
 * Scales the percentage by the numeric multiplier, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function multiplyPercent(source:percent, multiplier:number, handleOverflowOrThrowError?:true | ((source:percent, multiplier:number) => percent)):percent;
/** Rounds a percentage to the nearest integer, or truncates it when floorRound is true. */
declare function roundPercent(source:percent, floorRound?:true):percent;

/**
 * Converts a number to opacity, clamping to 0–100 by default and mapping NaN to 0.
 * @param handleOverflowOrThrowError - Use true to throw on invalid input, or provide a callback to supply the result.
 */
declare function asAlpha100(source:number, handleOverflowOrThrowError?:true | ((source:number) => alpha100)):alpha100;
/** Applies one opacity to another by multiplying the operands and dividing by 100. */
declare function addAlpha100(source:alpha100, add:alpha100):alpha100;
/**
 * Reverses the application of a opacity by multiplying the quotient by 100. The default result stays in 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function removeAlpha100(source:alpha100, remove:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, remove:alpha100) => alpha100)):alpha100;
/**
 * Adds two opacity values, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function plusAlpha100(source:alpha100, increment:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, increment:alpha100) => alpha100)):alpha100;
/**
 * Subtracts the second opacity from the first, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function minusAlpha100(source:alpha100, decrement:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, decrement:alpha100) => alpha100)):alpha100;
/**
 * Scales the opacity by the numeric multiplier, with the default result constrained to 0–100.
 * @param handleOverflowOrThrowError - Use true to throw when the operation is invalid, or provide a callback to supply the result.
 */
declare function multiplyAlpha100(source:alpha100, multiplier:number, handleOverflowOrThrowError?:true | ((source:alpha100, multiplier:number) => alpha100)):alpha100;

// ] <--- BASIC TYPES & UTILS ----


//---- PRIMITIVE TYPES ---> [
/** A string, boolean, or number. */
type BasicType = 		string | boolean | number;
/** A basic value or an object, including arrays and functions. Excludes nullish values, symbols, and bigints. */
type Something = 		BasicType | object;
/** An object with no properties. String, number, and symbol keys cannot have a value. */
type EmptyObject = 		Record<PropertyKey, never>;
/** A JSON-shaped value. The number type also permits NaN and infinities in memory. */
type PlainValue = 		BasicType | null | PlainObject | readonly PlainValue[];
/** A record with string keys and JSON-shaped values, including nested records and arrays. */
type PlainObject = 		{ [key: string]: PlainValue };
/** A {@link Something} value, null, or undefined. */
type Dynamic = 			Something | null | undefined;
/** A nullish value: null or undefined. */
type Null = 			null | undefined;
/** Removes null and undefined from the members of T. */
type NotNull<T> = 		T extends Null ? never : T;
/** Allows null and undefined alongside T. */
type OrNull<T> = 		T | Null;
/** Values treated as empty by utility type guards. */
type Empty = 			null | undefined | 0 | '';
/** Excludes the members of `Empty` from a union. */
type NotEmpty<T> = 		T extends Empty ? never : T;
/** A value of type `T` or one of the values in `Empty`. */
type OrEmpty<T> = 		T | Empty;

/** An array with first() and last() methods. Both return undefined when the array is empty. See {@link extArray}. */
type ExtArray<T> = Array<T> & {
	/** Returns the first element, or undefined for an empty array. */
	first: () => T | undefined;
	/** Returns the last element, or undefined for an empty array. */
	last: () => T | undefined;
};
/** An array whose element type is never. */
type EmptyArray = 		Array<never>;
/** An array of {@link Dynamic} values. */
type DynamicArray = 	Array<Dynamic>;
/** An array of {@link Something} values. */
type SomeArray = 		Array<Something>;
/** An array whose static length is TLength. The type does not freeze the array at runtime. */
type FixedArray<TLength extends number, T> = Array<T> & { length:TLength };
/** A value of type T or an array of T values. */
type OrArray<T> = 		T | Array<T>;
/** A callable type with parameter tuple TArgs and return type TReturn. */
type AnyFunction<TArgs extends Dynamic[] = never[], TReturn = void> = (...args:TArgs) => TReturn;
/** A function called without arguments and whose result is ignored. */
type EmptyFunction = 	() => void;
/** Removes callable members from the union T. */
type NotFunction<T> = 	T extends AnyFunction ? never : T;
/** A function that takes no arguments and returns T. */
type TypedGetter<T> = 	() => T;
/** A function that accepts a value of type T and returns void. */
type TypedSetter<T> = 	(value:T) => void;

/** Any JavaScript value other than null and undefined, including symbols and bigints. */
type Defined = 			Something | bigint | symbol;

/** A two-dimensional point with x and y coordinates. */
type Point<T extends integer | number> = 		{ x:T; y:T };
/** A rectangle described by its x and y coordinates, width, and height. */
type Rectangle<T extends integer | number> = 	{ x:T; y:T; width:T; height:T };
/** An area described by the coordinates of two opposite corners. */
type Area<T extends integer | number> = 		{ x1:T; y1:T; x2:T; y2:T };
/** A width and height in the same numeric type. */
type Size<T extends integer | number> = 		{ width:T; height:T };
/** The four edges of a region together with its width and height. */
type Bounds<T extends integer | number> = 		{ left:T; right:T; top:T; bottom:T; width:T; height:T };

// ] <--- PRIMITIVE TYPES ----


//---- NARROW & SERVICE TYPES ---> [

/** Recursively marks properties readonly at the type level. */
type DeepReadonly<T> = 			{ readonly [P in keyof T]:DeepReadonly<T[P]> };

/** Removes readonly from the top-level properties of T. */
type Writeable<T> = 			{ -readonly [P in keyof T]:T[P] };

/** Recursively removes readonly from properties of T. */
type DeepWriteable<T> = 		{ -readonly [P in keyof T]:DeepWriteable<T[P]> };

/** Allows each property value to be undefined while preserving the original optional modifiers. */
type DefineRequire<T> = 		{ [P in keyof T]:T[P] | undefined; };

/** A constructor returning TClass whose arguments, if supplied, are void. */
type Constructable<TClass> = 	new (...args:void[]) => TClass;

/** A constructor with parameter tuple TArgs that returns an instance of TClass. */
type ConstructableWithArgs<TClass, TArgs extends unknown[]> = new (...args:TArgs) => TClass;

/** A copy of T with the specified property keys K removed. */
type OmitProps<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

/** Extracts the parameter tuple of a function, or never for a non-function. */
type FuncArgsTypes<F> = 		F extends (...args:infer A) => any ? A : never;//eslint-disable-line  @typescript-eslint/no-explicit-any

/** Extracts the return type of a function, or never for a non-function. */
type FuncReturnType<F> = 		F extends (...args:any) => infer R ? R : never;//eslint-disable-line  @typescript-eslint/no-explicit-any

/** Returns the fallback for an Empty value, NaN, or either infinity. Otherwise returns the original value. */
declare function asDefault<T>(object:T|Empty, defaultValue:NotEmpty<T>):NotEmpty<T>;
/** Returns whether the value is outside Empty and is not NaN. Both infinities count as defined. */
declare function isDefined<T>(object:T|Empty):object is NotEmpty<T>;
/** Checks whether the value is outside Empty and is not NaN, narrowing to the nonempty part of T. It does not validate T's shape. */
declare function isDefinedAs<T>(object:NotEmpty<T>|Empty):object is NotEmpty<T>;
/** Returns true for values in Empty and for NaN. */
declare function notDefined(object:unknown):boolean;

/** Checks whether the input is a JavaScript function, including async functions and classes. */
declare function isAFunction<T extends AnyFunction = AnyFunction>(func:unknown):func is T;
/** Returns true when the input is not a JavaScript function. */
declare function notAFunction(func:unknown):boolean;

/** Checks whether the input is an instance of Array in the current realm. */
declare function isArray<T>(arg:T|Array<T>|Empty):arg is Array<T>;
/** Returns the original array or collects the supplied elements into a new array with first() and last() methods. */
declare function extArray<T>(source:T|Array<T>, ...sourceElements:Array<T>):ExtArray<T>;

/** Checks whether a value in an array is present. Null, undefined, and NaN search values are treated as absent. */
declare function isExist<T>(source:Array<T>, value:T):boolean;
/** Checks whether a key in a Map is present. Null, undefined, and NaN search values are treated as absent. */
declare function isExist<K>(source:Map<K, Something>, value:K):boolean;

/** Checks whether a value in an array is absent. Null, undefined, and NaN search values are treated as absent. */
declare function notExist<T>(source:Array<T>, value:T):boolean;
/** Checks whether a key in a Map is absent. Null, undefined, and NaN search values are treated as absent. */
declare function notExist<K>(source:Map<K, Something>, value:K):boolean;

// ] <--- NARROW & SERVICE TYPES ----


//---- LITERAL TYPES ---> [

/** The binary digits 0 and 1, as numbers or single-character strings. */
declare type BinaryLiteral = 			0 | 1 | "0" | "1";
/** The digits 0 through 3, as numbers or single-character strings. */
declare type DoubleBinaryLiteral = 		BinaryLiteral | 2 | 3 | "2" | "3";
/** The octal digits 0 through 7, as numbers or single-character strings. */
declare type OctalLiteral = 			DoubleBinaryLiteral | 4 | 5 | 6 | 7 | "4" | "5" | "6" | "7";
/** The decimal digits 0 through 9, as numbers or single-character strings. */
declare type DecimalLiteral = 			OctalLiteral | 8 | 9 | "8" | "9";
/** Decimal digits and the lowercase hexadecimal letters a through f. */
declare type HexLiteral = 				DecimalLiteral | "a" | "b" | "c" | "d" | "e" | "f";
/** Decimal digits and lowercase Latin letters a through v. */
declare type DoubleHexLiteral = 		HexLiteral | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" |
									   "r" | "s" | "t" | "u" | "v";
/** Decimal digits and all uppercase and lowercase Latin letters. */
declare type TripleHexLiteral = 		DoubleHexLiteral | "w" | "x" | "y" | "z" | "A" | "B" | "C" | "D" | "E" | "F" |
									   "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" |
									   "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
/** A single lowercase Latin letter from a through z. */
declare type EngLowerLetterLiteral = 	"a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" |
										"n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z";
/** A single uppercase Latin letter from A through Z. */
declare type EngUpperLetterLiteral = 	"A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" |
										"N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
/** A single uppercase or lowercase Latin letter. */
declare type EngLetterLiteral = 		EngLowerLetterLiteral | EngUpperLetterLiteral;
/** A decimal digit or a single Latin letter. Equivalent to {@link TripleHexLiteral}. */
declare type Literal = 					TripleHexLiteral | EngLetterLiteral;

// ] <--- LITERAL TYPES ----


/** The complete set of utility functions installed on an object by the package initializer. */
interface Global {

	/** See {@link !plusPInt4}. */
	plusPInt4: 		typeof plusPInt4;
	/** See {@link !minusPInt4}. */
	minusPInt4: 	typeof minusPInt4;
	/** See {@link !asPInt4}. */
	asPInt4: 		typeof asPInt4;

	/** See {@link !plusPInt8}. */
	plusPInt8: 		typeof plusPInt8;
	/** See {@link !minusPInt8}. */
	minusPInt8: 	typeof minusPInt8;
	/** See {@link !asPInt8}. */
	asPInt8: 		typeof asPInt8;

	/** See {@link !plusPInt16}. */
	plusPInt16: 	typeof plusPInt16;
	/** See {@link !minusPInt16}. */
	minusPInt16: 	typeof minusPInt16;
	/** See {@link !asPInt16}. */
	asPInt16: 		typeof asPInt16;

	/** See {@link !plusPInt32}. */
	plusPInt32: 	typeof plusPInt32;
	/** See {@link !minusPInt32}. */
	minusPInt32: 	typeof minusPInt32;
	/** See {@link !asPInt32}. */
	asPInt32: 		typeof asPInt32;

	/** See {@link !plusPInt}. */
	plusPInt: 		typeof plusPInt;
	/** See {@link !minusPInt}. */
	minusPInt: 		typeof minusPInt;
	/** See {@link !asPInt}. */
	asPInt: 		typeof asPInt;


	/** See {@link !plusInt4}. */
	plusInt4: 		typeof plusInt4;
	/** See {@link !minusInt4}. */
	minusInt4: 		typeof minusInt4;
	/** See {@link !asInt4}. */
	asInt4: 		typeof asInt4;

	/** See {@link !plusInt8}. */
	plusInt8: 		typeof plusInt8;
	/** See {@link !minusInt8}. */
	minusInt8: 		typeof minusInt8;
	/** See {@link !asInt8}. */
	asInt8: 		typeof asInt8;

	/** See {@link !plusInt16}. */
	plusInt16: 		typeof plusInt16;
	/** See {@link !minusInt16}. */
	minusInt16: 	typeof minusInt16;
	/** See {@link !asInt16}. */
	asInt16: 		typeof asInt16;

	/** See {@link !plusInt32}. */
	plusInt32: 		typeof plusInt32;
	/** See {@link !minusInt32}. */
	minusInt32: 	typeof minusInt32;
	/** See {@link !asInt32}. */
	asInt32: 		typeof asInt32;

	/** See {@link !plusInt}. */
	plusInt: 		typeof plusInt;
	/** See {@link !minusInt}. */
	minusInt: 		typeof minusInt;
	/** See {@link !asInt}. */
	asInt: 			typeof asInt;


	/** See {@link !plusUInt4}. */
	plusUInt4: 		typeof plusUInt4;
	/** See {@link !minusUInt4}. */
	minusUInt4: 	typeof minusUInt4;
	/** See {@link !asUInt4}. */
	asUInt4: 		typeof asUInt4;

	/** See {@link !plusUInt8}. */
	plusUInt8: 		typeof plusUInt8;
	/** See {@link !minusUInt8}. */
	minusUInt8: 	typeof minusUInt8;
	/** See {@link !asUInt8}. */
	asUInt8: 		typeof asUInt8;

	/** See {@link !plusUInt16}. */
	plusUInt16: 	typeof plusUInt16;
	/** See {@link !minusUInt16}. */
	minusUInt16: 	typeof minusUInt16;
	/** See {@link !asUInt16}. */
	asUInt16: 		typeof asUInt16;

	/** See {@link !plusUInt32}. */
	plusUInt32: 	typeof plusUInt32;
	/** See {@link !minusUInt32}. */
	minusUInt32: 	typeof minusUInt32;
	/** See {@link !asUInt32}. */
	asUInt32: 		typeof asUInt32;

	/** See {@link !plusUInt}. */
	plusUInt: 		typeof plusUInt;
	/** See {@link !minusUInt}. */
	minusUInt: 		typeof minusUInt;
	/** See {@link !asUInt}. */
	asUInt: 		typeof asUInt;

	/** See {@link !plusUIntNot0}. */
	plusUIntNot0: 	typeof plusUIntNot0;
	/** See {@link !minusUIntNot0}. */
	minusUIntNot0: 	typeof minusUIntNot0;
	/** See {@link !asUIntNot0}. */
	asUIntNot0: 	typeof asUIntNot0;

	/** See {@link !asGreater0}. */
	asGreater0: typeof asGreater0;

	/** See {@link !as0orGreater}. */
	as0orGreater: typeof as0orGreater;

	/** See {@link !asDegrees180}. */
	asDegrees180: typeof asDegrees180;
	/** See {@link !plusDegrees180}. */
	plusDegrees180: typeof plusDegrees180;
	/** See {@link !minusDegrees180}. */
	minusDegrees180: typeof minusDegrees180;

	/** See {@link !asDegrees360}. */
	asDegrees360: typeof asDegrees360;
	/** See {@link !plusDegrees360}. */
	plusDegrees360: typeof plusDegrees360;
	/** See {@link !minusDegrees360}. */
	minusDegrees360: typeof minusDegrees360;

	/** See {@link !asDegrees}. */
	asDegrees: typeof asDegrees;
	/** See {@link !plusDegrees}. */
	plusDegrees: typeof plusDegrees;
	/** See {@link !minusDegrees}. */
	minusDegrees: typeof minusDegrees;

	/** See {@link !asRadians}. */
	asRadians: typeof asRadians;
	/** See {@link !plusRadians}. */
	plusRadians: typeof plusRadians;
	/** See {@link !minusRadians}. */
	minusRadians: typeof minusRadians;

	/** See {@link !asColorRGB}. */
	asColorRGB: typeof asColorRGB;
	/** See {@link !colorFromARGB}. */
	colorFromARGB: typeof colorFromARGB;
	/** See {@link !colorFromRGBA}. */
	colorFromRGBA: typeof colorFromRGBA;

	/** See {@link !asColorARGB}. */
	asColorARGB: typeof asColorARGB;
	/** See {@link !colorToARGB}. */
	colorToARGB: typeof colorToARGB;

	/** See {@link !asColorRGBA}. */
	asColorRGBA: typeof asColorRGBA;
	/** See {@link !colorToRGBA}. */
	colorToRGBA: typeof colorToRGBA;

	/** See {@link !asRatio}. */
	asRatio: typeof asRatio;
	/** See {@link !addRatio}. */
	addRatio: typeof addRatio;
	/** See {@link !removeRatio}. */
	removeRatio: typeof removeRatio;
	/** See {@link !multiplyRatio}. */
	multiplyRatio: typeof multiplyRatio;

	/** See {@link !asAlpha}. */
	asAlpha: typeof asAlpha;
	/** See {@link !addAlpha}. */
	addAlpha: typeof addAlpha;
	/** See {@link !removeAlpha}. */
	removeAlpha: typeof removeAlpha;
	/** See {@link !plusAlpha}. */
	plusAlpha: typeof plusAlpha;
	/** See {@link !minusAlpha}. */
	minusAlpha: typeof minusAlpha;
	/** See {@link !multiplyAlpha}. */
	multiplyAlpha: typeof multiplyAlpha;

	/** See {@link !asPercent}. */
	asPercent: typeof asPercent;
	/** See {@link !addPercent}. */
	addPercent: typeof addPercent;
	/** See {@link !removePercent}. */
	removePercent: typeof removePercent;
	/** See {@link !plusPercent}. */
	plusPercent: typeof plusPercent;
	/** See {@link !minusPercent}. */
	minusPercent: typeof minusPercent;
	/** See {@link !multiplyPercent}. */
	multiplyPercent: typeof multiplyPercent;
	/** See {@link !roundPercent}. */
	roundPercent: typeof roundPercent;

	/** See {@link !asAlpha100}. */
	asAlpha100: typeof asAlpha100;
	/** See {@link !addAlpha100}. */
	addAlpha100: typeof addAlpha100;
	/** See {@link !removeAlpha100}. */
	removeAlpha100: typeof removeAlpha100;
	/** See {@link !plusAlpha100}. */
	plusAlpha100: typeof plusAlpha100;
	/** See {@link !minusAlpha100}. */
	minusAlpha100: typeof minusAlpha100;
	/** See {@link !multiplyAlpha100}. */
	multiplyAlpha100: typeof multiplyAlpha100;

	/** See {@link !asDefault}. */
	asDefault: typeof asDefault;
	/** See {@link !isDefined}. */
	isDefined: typeof isDefined;
	/** See {@link !isDefinedAs}. */
	isDefinedAs: typeof isDefinedAs;
	/** See {@link !notDefined}. */
	notDefined: typeof notDefined;

	/** See {@link !isAFunction}. */
	isAFunction: typeof isAFunction;
	/** See {@link !notAFunction}. */
	notAFunction: typeof notAFunction;

	/** See {@link !isArray}. */
	isArray: typeof isArray;
	/** See {@link !extArray}. */
	extArray: typeof extArray;

	/** See {@link !isExist}. */
	isExist: typeof isExist;

	/** See {@link !notExist}. */
	notExist: typeof notExist;
}
