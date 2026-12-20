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
/** Smart extended boolean 'true' */
type ExtBooleanTrue = true | "true" | 1 | "1";
/** Smart extended boolean 'false' */
type ExtBooleanFalse = false | "false" | 0 | "0";
/** Smart extended boolean type */
type ExtBoolean = boolean | ExtBooleanTrue | ExtBooleanFalse;

// math types:
/** PI radians (half circle) -> 180 degrees
 * - approximate value */
type Pi = 				3.141592653589793;
/** Negative (clockwise) Pi radians (revers half of circle) -> -90 degrees
 * - approximate value */
type NegativePi = 		-3.141592653589793;
/** Half of Pi radians (quad of circle) -> 90 degrees
 * - approximate value */
type HalfPi = 			1.5707963267948966;
/** Negative (clockwise) half of Pi radians (revers quad of circle) -> -90 degrees
 * - approximate value */
type NegativeHalfPi = 	-1.5707963267948966;
/** Double Pi radians (full circle) -> 360 degrees
 * - approximate value */
type DoublePi = 		6.283185307179586;

// extended numeric types:
/** Truncated 4-bit signed integer number type to represent a positive integer values (__'NaN'__ excluded)
 * - range [0 .. 7]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asPInt4}, {@link plusPInt4}, {@link minusPInt4}. */
type pint4 = 			0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** Truncated 8-bit signed integer number type to represent a positive integer values (__'NaN'__ excluded)
 * - range [0 .. 127 / 0x7F]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asPInt8}, {@link plusPInt8}, {@link minusPInt8}. */
type pint8 = 			pint4 | 8 | 9 | 10 | 16 | 32 | 64 | 100 | /*127*/0x7F;
/** Truncated 16-bit signed integer number type to represent a positive integer values (__'NaN'__ excluded)
 * - range [0 .. 32767 / 0x7FFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asPInt16}, {@link plusPInt16}, {@link minusPInt16}. */
type pint16 = 			pint8 | 128 | 256 | 512 | 1024 | 1000 | 2048 | 4096 | 8192 | 10000 | 16384 | /*32767*/0x7FFF;
/** Truncated 32-bit signed integer number type to represent a positive integer values (__'NaN'__ excluded)
 * - range [0 .. 2147483647 / 0x7FFFFFFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asPInt32}, {@link plusPInt32}, {@link minusPInt32}. */
type pint32 = 			pint16 | 32768 | 65536 | 100000 | 1000000 | /*2147483647*/0x7FFFFFFF;
/** Truncated 64-bit signed integer number type to represent a positive integer values (__'NaN'__ excluded)
 * - not real 2^64^/2-1 (9223372036854775807), but 2^53^-1 (9007199254740991) instead
 * - with an upper limit as Number.MAX_SAFE_INTEGER
 * - range [0 .. 9007199254740991 / Number.MAX_SAFE_INTEGER]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asPInt}, {@link plusPInt}, {@link minusPInt}. */
type pint = 			pint32 | 2147483648 | /*9223372036854775807*/ 9007199254740991;
/** Unsigned 4-bit integer number type (__'NaN'__ excluded)
 * - range [0 .. 15 / 0xF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asUInt4}, {@link plusUInt4}, {@link minusUInt4}. */
type uint4 = 			pint4 | 8 | 9 | 10 | /*15*/0xF;
/** Unsigned 8-bit integer number type (__'NaN'__ excluded)
 * - range [0 .. 255 / 0xFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asUInt8}, {@link plusUInt8}, {@link minusUInt8}. */
type uint8 = 			uint4 | pint8 | /*255*/0xFF;
/** Unsigned 16-bit integer number type (__'NaN'__ excluded)
 * - range [0 .. 65535 / 0xFFFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asUInt16}, {@link plusUInt16}, {@link minusUInt16}. */
type uint16 = 			uint8 | pint16 | /*65535*/0xFFFF;
/** Unsigned 32-bit integer number type (__'NaN'__ excluded)
 * - range [0 .. 4294967295 / 0xFFFFFFFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asUInt32}, {@link plusUInt32}, {@link minusUInt32}. */
type uint32 = 			uint16 | pint32 | /*4294967295*/0xFFFFFFFF;
/** Unsigned 64-bit integer number type (__'NaN'__ excluded)
 * - not real 2^64^-1 (18446744073709551615) number, but 2^53^-1 (9007199254740991) instead
 * - with an upper limit as Number.MAX_SAFE_INTEGER
 * - range [0 .. 9007199254740991 / Number.MAX_SAFE_INTEGER]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asUInt}, {@link plusUInt}, {@link minusUInt}. */
type uint = 			uint32 | pint | /*18446744073709551615*/ 9007199254740991;
/** Signed 4-bit integer number type (__'NaN'__ excluded)
 * - range[-8 .. 7]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asInt4}, {@link plusInt4}, {@link minusInt4}.*/
type int4 = 			pint4 | -1 | -2 | -3 | -4 | -5 | -6 | -7 | -8;
/** Signed 8-bit integer number type (__'NaN'__ excluded)
 * - range[-128 / -0x80 .. 127 / 0x7F]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asInt8}, {@link plusInt8}, {@link minusInt8}. */
type int8 = 			uint4 | int4 | pint8 | -9 | -10 | -11 | -12 | -13 | -14 | /*-15*/-0xF | -100 | /*-128*/-0x80;
/** Signed 16-bit integer number type (__'NaN'__ excluded)
 * - range [-32768 / -0x8000 .. 32767 / 0x7FFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asInt16}, {@link plusInt16}, {@link minusInt16}. */
type int16 = 			uint8 | int8 | pint16 | -128 | -256 | -512 | -1024 | -1000 | -2048 | -4096 | -8192 | -10000 | -16384 | /*-32768*/-0x8000;
/** Signed 32-bit integer number type (__'NaN'__ excluded)
 * - range [-2147483648 / -0x80000000 .. 2147483647 / 0x7FFFFFFF]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asInt32}, {@link plusInt32}, {@link minusInt32}. */
type int32 = 			uint16 | int16 | pint32 | -32768 | -65536 | -100000 | -1000000 | /*-2147483648*/-0x80000000;
/** Signed 64-bit integer number type (__'NaN'__ excluded)
 * - not real range [ -2^64^/2 , 2^64^/2-1 ], but range [ -2^53^-1 , 2^53^-1 ] instead
 * - with a lower limit as Number.MIN_SAFE_INTEGER
 * - with an upper limit as Number.MAX_SAFE_INTEGER
 * - range [-9007199254740991 / Number.MIN_SAFE_INTEGER .. 9007199254740991 / Number.MAX_SAFE_INTEGER]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asInt}, {@link plusInt}, {@link minusInt}. */
type int = 				uint32 | int32 | pint | /*-9223372036854775808*/ -9007199254740991;
/** The degree measure of an angle within 180 degrees (__'NaN'__ excluded)
 * - minimum value down to -180 degrees (exclude)
 * - maximum value is 180 degrees
 * - range [>-180 .. 180.0]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asDegrees180}, {@link plusDegrees180}, {@link minusDegrees180}. */
type degrees180 = 		0 | 0.001 | 45 | 90 | 135 | 180 | -45 | -90 | -135 | -179.999;
/** The degree measure of an angle within 360 degrees (__'NaN'__ excluded)
 * - minimum value is 0 degrees
 * - maximum value up to 360 degrees (exclude, 360 is 0)
 * - range [0.0 .. <360]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asDegrees360}, {@link plusDegrees360}, {@link minusDegrees360}. */
type degrees360 = 		0 | 0.001 | 45 | 90 | 135 | 180 | 225 | 270 | 315 | 359.999;
/** A type for any angle value in degrees, including -360 degrees and lower, as well as values above 360 degrees (__'NaN'__ excluded)
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asDegrees}, {@link plusDegrees}, {@link minusDegrees}.  */
type degrees = 			degrees180 | degrees360 | 360 | 450 | -180 | -360 | -450;
/** A type for angle values in radians (__'NaN'__ excluded)
 * - minimum value down to -2*Pi (exclude)
 * - maximum value up to 2*Pi (exclude)
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asRadians}, {@link plusRadians}, {@link minusRadians}. */
type radians = 			0 | HalfPi | Pi | DoublePi | NegativeHalfPi | NegativePi;
/** A type representing 24-bit RGB color (__3 bytes__ per pixel, __'NaN'__ excluded)
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asColorRGB}. */
type colorRGB = 		uint16 | int16 | 0x000000 | 0xFFFFFF | 0xFFFF00 | 0xFF00FF | 0x00FFFF | 0xFF0000 | 0x00FF00 | 0x0000FF;
/** A type representing 32-bit ARGB color (__4 bytes__ per pixel, __'NaN'__ excluded)
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asColorARGB}. */
type colorARGB = 		uint32 | int32 | 0xFF000000 | 0xFFFFFFFF | 0x00000000 | 0x00FFFFFF | 0xFFFFFF00 | 0xFF00FFFF | 0xFFFF00FF | 0xFFFF0000 | 0xFF00FF00 | 0xFF0000FF;
/** A type representing 32-bit RGBA color (__4 bytes__ per pixel, __'NaN'__ excluded)
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asColorRGBA}. */
type colorRGBA = 		uint32 | int32 | 0x000000FF | 0xFFFFFFFF | 0x00000000 | 0xFFFFFF00 | 0xFF0000FF | 0x00FF00FF | 0x0000FFFF |	0xFF000000 | 0x00FF0000 | 0x0000FF00;
/** A type representing a ratio (multiplier) from 0 to 1.0 (__'NaN'__ excluded)
 * - range [0.0 .. 1.0]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global methods: {@link asRatio}, {@link addRatio}, {@link removeRatio}, {@link multiplyRatio}. */
type ratio = 			0 | 0.1 | 0.2 | 0.25 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.75 | 0.8 | 0.9 | 1.0;
/** Type for indicating opacity from 0 to 1 (__'NaN'__ excluded)
 * - 0 - absolutely transparent
 * - 1.0 - completely opaque
 * - alias for _'ratio'_
 * - range [0.0 .. 1.0]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asAlpha}, {@link addAlpha}, {@link removeAlpha}, {@link plusAlpha}, {@link minusAlpha}, {@link multiplyAlpha}. */
type alpha = 			ratio;
/** Type for indicating percent from 0% to 100% (__'NaN'__ excluded)
 * - 0 - empty, not any count available
 * - 100 - fully complete, all counts available
 * - range [0.0 .. 100.0]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asPercent}, {@link addPercent}, {@link removePercent}, {@link plusPercent}, {@link minusPercent}, {@link multiplyPercent}, {@link roundPercent}. */
type percent = 			0 | 0.1 | 1 | 2 | 5 | 10 | 15 | 20 | 25 | 30 | 50 | 75 | 80 | 90 | 99.9 | 100;
/** Type for indicating opacity from 0% to 100% (__'NaN'__ excluded)
 * - 0 - absolutely transparent
 * - 100 - completely opaque
 * - alias for 'percent'
 * - range [0.0 .. 100.0]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asAlpha100}, {@link addAlpha100}, {@link removeAlpha100}, {@link plusAlpha100}, {@link minusAlpha100}, {@link multiplyAlpha100}. */
type alpha100 = 		percent;
/** Unsigned numeric value exclude 0 (__'NaN'__ excluded)
 * - range [1 .. 9007199254740991 / Number.MAX_SAFE_INTEGER]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asUIntNot0}, {@link plusUIntNot0}, {@link minusUIntNot0}. */
type uintMoreZero = 	Exclude<uint, 0>;
/** Type for any positive numeric value exclude 0 (__'NaN'__ excluded)
 * - range [ >0 .. Number.MAX_VALUE]
 * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link asGreater0}. */
type numberMoreZero = 	0.1 | 0.25 | 0.3 | 0.5 | 0.7 | 0.75 | 0.9 | 1.0 | 1.1 | 1.5 | 2 | 10 | 100 | 1000 | 10000 | 100000;
/** Type for any positive numeric value (__'NaN'__ excluded)
 * - range [0 .. Number.MAX_VALUE]
 *  * @warning Do not use unsafe '<b>as</b>' explicit cast from <i>number</i>. Recommended to use a safe global method {@link as0orGreater}. */
type numberZeroOrMore = numberMoreZero | 0;
/** Type for any integer value
 * - 'NaN' excluded
 * - excluding color-values */
type integer = 			uint | int | uintMoreZero;
/** Type for any numeric value (narrowed _'number'_ type)
 * - 'NaN' excluded
 * - excluding color-, opaque-, ratio-, angle- values */
type numeric = 			integer | numberMoreZero | numberZeroOrMore;
/**
 * Increment a value of numeric 'pint' type by a value of the same type.
 * @param source The initial value (value that will increment) of a numeric type
 * @param increment The value by which it is increasing
 * @param handleOverflowOrThrowError Callback to handle the result of overflow of the maximal limit,
 * or 'true'-flag for error throwing if overflow is happen
 * @return The result of increased initial value by a value of the same type
 */
declare function plusPInt(source:pint, increment:number, handleOverflowOrThrowError?:true | ((source:pint, increasingBy:number) => pint)):pint;
/**
 * Decrement a value of numeric 'pint' type by a value of the same type.
 * @param source The initial value (value that will decrement) of a numeric type
 * @param decrement The value by which it is decreasing
 * @param handleOverflowOrThrowError Callback to handle the result of overflow of the minimal limit,
 * or 'true'-flag for error throwing if overflow is happen
 * @return The result of decreased initial value by a value of the same type
 */
declare function minusPInt(source:pint, decrement:number, handleOverflowOrThrowError?:true | ((source:pint, decreasingBy:number) => pint)):pint;
declare function asPInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint)):pint;
declare function plusPInt4(source:pint4, increment:number, handleOverflowOrThrowError?:true | ((source:pint4, increasingBy:number) => pint4)):pint4;
declare function minusPInt4(source:pint4, decrement:number, handleOverflowOrThrowError?:true | ((source:pint4, decreasingBy:number) => pint4)):pint4;
declare function asPInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint4)):pint4;
declare function plusPInt8(source:pint8, increment:number, handleOverflowOrThrowError?:true | ((source:pint8, increasingBy:number) => pint8)):pint8;
declare function minusPInt8(source:pint8, decrement:number, handleOverflowOrThrowError?:true | ((source:pint8, decreasingBy:number) => pint8)):pint8;
declare function asPInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint8)):pint8;
declare function plusPInt16(source:pint16, increment:number, handleOverflowOrThrowError?:true | ((source:pint16, increasingBy:number) => pint16)):pint16;
declare function minusPInt16(source:pint16, decrement:number, handleOverflowOrThrowError?:true | ((source:pint16, decreasingBy:number) => pint16)):pint16;
declare function asPInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint16)):pint16;
declare function plusPInt32(source:pint32, increment:number, handleOverflowOrThrowError?:true | ((source:pint32, increasingBy:number) => pint32)):pint32;
declare function minusPInt32(source:pint32, decrement:number, handleOverflowOrThrowError?:true | ((source:pint32, decreasingBy:number) => pint32)):pint32;
declare function asPInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => pint32)):pint32;

declare function plusUInt(source:uint, increment:number, handleOverflowOrThrowError?:true | ((source:uint, increasingBy:number) => uint)):uint;
declare function minusUInt(source:uint, decrement:number, handleOverflowOrThrowError?:true | ((source:uint, decreasingBy:number) => uint)):uint;
declare function asUInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint)):uint;
declare function plusUInt4(source:uint4, increment:number, handleOverflowOrThrowError?:true | ((source:uint4, increasingBy:number) => uint4)):uint4;
declare function minusUInt4(source:uint4, decrement:number, handleOverflowOrThrowError?:true | ((source:uint4, decreasingBy:number) => uint4)):uint4;
declare function asUInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint4)):uint4;
declare function plusUInt8(source:uint8, increment:number, handleOverflowOrThrowError?:true | ((source:uint8, increasingBy:number) => uint8)):uint8;
declare function minusUInt8(source:uint8, decrement:number, handleOverflowOrThrowError?:true | ((source:uint8, decreasingBy:number) => uint8)):uint8;
declare function asUInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint8)):uint8;
declare function plusUInt16(source:uint16, increment:number, handleOverflowOrThrowError?:true | ((source:uint16, increasingBy:number) => uint16)):uint16;
declare function minusUInt16(source:uint16, decrement:number, handleOverflowOrThrowError?:true | ((source:uint16, decreasingBy:number) => uint16)):uint16;
declare function asUInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint16)):uint16;
declare function plusUInt32(source:uint32, increment:number, handleOverflowOrThrowError?:true | ((source:uint32, increasingBy:number) => uint32)):uint32;
declare function minusUInt32(source:uint32, decrement:number, handleOverflowOrThrowError?:true | ((source:uint32, decreasingBy:number) => uint32)):uint32;
declare function asUInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => uint32)):uint32;
declare function plusUIntNot0(source:uintMoreZero, increment:number, handleOverflowOrThrowError?:true | ((source:uintMoreZero, increasingBy:number) => uintMoreZero)):uintMoreZero;
declare function minusUIntNot0(source:uintMoreZero, decrement:number, handleOverflowOrThrowError?:true | ((source:uintMoreZero, decreasingBy:number) => uintMoreZero)):uintMoreZero;
declare function asUIntNot0(source:number, handleOverflowOrThrowError?:true | ((source:number) => uintMoreZero)):uintMoreZero;

declare function plusInt(source:int, increment:number, handleOverflowOrThrowError?:true | ((source:int, increasingBy:number) => int)):int;
declare function minusInt(source:int, decrement:number, handleOverflowOrThrowError?:true | ((source:int, decreasingBy:number) => int)):int;
declare function asInt(source:number, handleOverflowOrThrowError?:true | ((source:number) => int)):int;
declare function plusInt4(source:int4, increment:number, handleOverflowOrThrowError?:true | ((source:int4, increasingBy:number) => int4)):int4;
declare function minusInt4(source:int4, decrement:number, handleOverflowOrThrowError?:true | ((source:int4, decreasingBy:number) => int4)):int4;
declare function asInt4(source:number, handleOverflowOrThrowError?:true | ((source:number) => int4)):int4;
declare function plusInt8(source:int8, increment:number, handleOverflowOrThrowError?:true | ((source:int8, increasingBy:number) => int8)):int8;
declare function minusInt8(source:int8, decrement:number, handleOverflowOrThrowError?:true | ((source:int8, decreasingBy:number) => int8)):int8;
declare function asInt8(source:number, handleOverflowOrThrowError?:true | ((source:number) => int8)):int8;
declare function plusInt16(source:int16, increment:number, handleOverflowOrThrowError?:true | ((source:int16, increasingBy:number) => int16)):int16;
declare function minusInt16(source:int16, decrement:number, handleOverflowOrThrowError?:true | ((source:int16, decreasingBy:number) => int16)):int16;
declare function asInt16(source:number, handleOverflowOrThrowError?:true | ((source:number) => int16)):int16;
declare function plusInt32(source:int32, increment:number, handleOverflowOrThrowError?:true | ((source:int32, increasingBy:number) => int32)):int32;
declare function minusInt32(source:int32, decrement:number, handleOverflowOrThrowError?:true | ((source:int32, decreasingBy:number) => int32)):int32;
declare function asInt32(source:number, handleOverflowOrThrowError?:true | ((source:number) => int32)):int32;

declare function asGreater0(source:number, handleOverflowOrThrowError?:true | ((source:number) => numberMoreZero)):numberMoreZero;

declare function as0orGreater(source:number, handleOverflowOrThrowError?:true | ((source:number) => numberZeroOrMore)):numberZeroOrMore;

declare function asDegrees180(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees180)):degrees180;
declare function plusDegrees180(source:degrees180, increment:number, handleOverflowOrThrowError?:true | ((source:degrees180, increasingBy:number) => degrees180)):degrees180;
declare function minusDegrees180(source:degrees180, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees180, decreasingBy:number) => degrees180)):degrees180;

declare function asDegrees360(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees360)):degrees360;
declare function plusDegrees360(source:degrees360, increment:number, handleOverflowOrThrowError?:true | ((source:degrees360, increasingBy:number) => degrees360)):degrees360;
declare function minusDegrees360(source:degrees360, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees360, decreasingBy:number) => degrees360)):degrees360;

declare function asDegrees(source:number, handleOverflowOrThrowError?:true | ((source:number) => degrees)):degrees;
declare function plusDegrees(source:degrees, increment:number, handleOverflowOrThrowError?:true | ((source:degrees, increasingBy:number) => degrees)):degrees;
declare function minusDegrees(source:degrees, decrement:number, handleOverflowOrThrowError?:true | ((source:degrees, decreasingBy:number) => degrees)):degrees;

declare function asRadians(source:number, handleOverflowOrThrowError?:true | ((source:number) => radians)):radians;
declare function plusRadians(source:radians, increment:number, handleOverflowOrThrowError?:true | ((source:radians, increasingBy:number) => radians)):radians;
declare function minusRadians(source:radians, decrement:number, handleOverflowOrThrowError?:true | ((source:radians, decreasingBy:number) => radians)):radians;

declare function asColorRGB(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorRGB)):colorRGB;
declare function colorFromARGB(source:colorARGB):colorRGB;
declare function colorFromRGBA(source:colorRGBA):colorRGB;

declare function asColorARGB(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorARGB)):colorARGB;
declare function colorToARGB(source:colorRGB, alpha?:alpha):colorARGB;

declare function asColorRGBA(source:number, handleOverflowOrThrowError?:true | ((source:number) => colorRGBA)):colorRGBA;
declare function colorToRGBA(source:colorRGB, alpha?:alpha):colorRGBA;

declare function asRatio(source:number, handleOverflowOrThrowError?:true | ((source:number) => ratio)):ratio;
declare function addRatio(source:ratio, add:ratio):ratio;
declare function removeRatio(source:ratio, remove:ratio, handleOverflowOrThrowError?:true | ((source:ratio, remove:ratio) => ratio)):ratio;
declare function multiplyRatio(source:ratio, multiplier:number, handleOverflowOrThrowError?:true | ((source:ratio, multiplier:number) => ratio)):ratio;

declare function asAlpha(source:number, handleOverflowOrThrowError?:true | ((source:number) => alpha)):alpha;
declare function addAlpha(source:alpha, add:alpha):alpha;
declare function removeAlpha(source:alpha, remove:alpha, handleOverflowOrThrowError?:true | ((source:alpha, remove:alpha) => alpha)):alpha;
declare function plusAlpha(source:alpha, increment:alpha, handleOverflowOrThrowError?:true | ((source:alpha, increment:alpha) => alpha)):alpha;
declare function minusAlpha(source:alpha, decrement:alpha, handleOverflowOrThrowError?:true | ((source:alpha, decrement:alpha) => alpha)):alpha;
declare function multiplyAlpha(source:alpha, multiplier:number, handleOverflowOrThrowError?:true | ((source:alpha, multiplier:number) => alpha)):alpha;

declare function asPercent(source:number, handleOverflowOrThrowError?:true | ((source:number) => percent)):percent;
declare function addPercent(source:percent, add:percent):percent;
declare function removePercent(source:percent, remove:percent, handleOverflowOrThrowError?:true | ((source:percent, remove:percent) => percent)):percent;
declare function plusPercent(source:percent, increment:percent, handleOverflowOrThrowError?:true | ((source:percent, increment:percent) => percent)):percent;
declare function minusPercent(source:percent, decrement:percent, handleOverflowOrThrowError?:true | ((source:percent, decrement:percent) => percent)):percent;
declare function multiplyPercent(source:percent, multiplier:number, handleOverflowOrThrowError?:true | ((source:percent, multiplier:number) => percent)):percent;
declare function roundPercent(source:percent, floorRound?:true):percent;

declare function asAlpha100(source:number, handleOverflowOrThrowError?:true | ((source:number) => alpha100)):alpha100;
declare function addAlpha100(source:alpha100, add:alpha100):alpha100;
declare function removeAlpha100(source:alpha100, remove:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, remove:alpha100) => alpha100)):alpha100;
declare function plusAlpha100(source:alpha100, increment:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, increment:alpha100) => alpha100)):alpha100;
declare function minusAlpha100(source:alpha100, decrement:alpha100, handleOverflowOrThrowError?:true | ((source:alpha100, decrement:alpha100) => alpha100)):alpha100;
declare function multiplyAlpha100(source:alpha100, multiplier:number, handleOverflowOrThrowError?:true | ((source:alpha100, multiplier:number) => alpha100)):alpha100;

// ] <--- BASIC TYPES & UTILS ----


//---- PRIMITIVE TYPES ---> [
/** A type for any basic (primitive) values: _string_, _boolean_, _unsigned integer_, _signed integer_, or any _number_
 * - exclude __'null'__ and __'undefined'__ */
type BasicType = 		string | boolean | uint | int | number;
/** A type for any primitive value (_string_, _boolean_, or _number_), defined object or array, but not _symbol_, not _null_, not _undefined_ */
type Something = 		BasicType | object;
/** Empty object (alias for '{}') */
type EmptyObject = 		{};// eslint-disable-line @typescript-eslint/no-empty-object-type
/** A type representing simple plain objects
 * @example
 * {
 * 		propName1: 0,
 * 		propName2: false,
 * 		propName3: "true",
 * 		propName4: [1, 2, 3]
 * 		...
 * 		propNameN: <other plain object or array of plain objects>
 * } */
type PlainObject = 		{ [key: string]: BasicType | PlainObject | Array<BasicType | PlainObject> };
/** A type for any primitive value (_string_, _boolean_, or _number_) or defined object, or not defined (_null_, _undefined_) */
type Dynamic = 			Something | null | undefined;
/** A type for specify a not defined value or nulled value */
type Null = 			null | undefined;
/** A type for exclude a not defined values */
type NotNull<T> = 		T extends Null ? never : T;
/** A type for values that can be not defined or null (alise for _T | null | undefined_) */
type OrNull<T> = 		T | Null;
/** Values treated as empty by utility type guards. */
type Empty = 			null | undefined | 0 | '';
/** Excludes values that TypeScript can represent distinctly as not defined. */
type NotEmpty<T> = 		T extends Empty ? never : T;
/** A type representing a values that can be not defined or can be a 'Not-A-Number' (alias for _T | NaN | null | undefined_) */
type OrEmpty<T> = 		T | Empty;

type ExtArray<T> = 		Array<T> & { first:() => T | undefined; last:() => T | undefined };
type EmptyArray = 		Array<never>;
type DynamicArray = 	Array<Dynamic>;
type SomeArray = 		Array<Something>;
type FixedArray<TLength extends number, T> = Array<T> & { length:TLength };
type OrArray<T> = 		T | Array<T>;
type AnyFunction<TArgs extends Dynamic[] = never[], TReturn = void> = (...args:TArgs) => TReturn;
type EmptyFunction = 	() => void;
type NotFunction<T> = 	T extends AnyFunction ? never : T;
type TypedGetter<T> = 	() => T;
type TypedSetter<T> = 	(value:T) => void;

type Defined = 			Something | EmptyObject | PlainObject | AnyFunction;

type Point<T extends integer | number> = 		{ x:T; y:T };
type Rectangle<T extends integer | number> = 	{ x:T; y:T; width:T; height:T };
type Area<T extends integer | number> = 		{ x1:T; y1:T; x2:T; y2:T };
type Size<T extends integer | number> = 		{ width:T; height:T };
type Bounds<T extends integer | number> = 		{ left:T; right:T; top:T; bottom:T; width:T; height:T };

// ] <--- PRIMITIVE TYPES ----


//---- NARROW & SERVICE TYPES ---> [

type DeepReadonly<T> = 			{ readonly [P in keyof T]:DeepReadonly<T[P]> };

type Writeable<T> = 			{ -readonly [P in keyof T]:T[P] };

type DeepWriteable<T> = 		{ -readonly [P in keyof T]:DeepWriteable<T[P]> };

type DefineRequire<T> = 		{ [P in keyof T]:T[P] | undefined; };

type Constructable<TClass> = 	new (...args:void[]) => TClass;

type ConstructableWithArgs<TClass, TArgs extends unknown[]> = new (...args:TArgs) => TClass;

type OmitProps<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;

type FuncArgsTypes<F> = 		F extends (...args:infer A) => any ? A : never;//eslint-disable-line  @typescript-eslint/no-explicit-any

type FuncReturnType<F> = 		F extends (...args:any) => infer R ? R : never;//eslint-disable-line  @typescript-eslint/no-explicit-any

declare function asDefault<T>(object:T|Empty, defaultValue:NotEmpty<T>):NotEmpty<T>;
declare function isDefined<T>(object:T|Empty):object is NotEmpty<T>;
declare function isDefinedAs<T>(object:NotEmpty<T>|Empty):object is NotEmpty<T>;
declare function notDefined<T>(object:T|Empty):object is never;

declare function isAFunction<T extends AnyFunction = AnyFunction>(func:unknown):func is T;
declare function notAFunction(func:unknown):boolean;

declare function isArray<T>(arg:T|Array<T>|Empty):arg is Array<T>;
declare function extArray<T>(source:T|Array<T>, ...sourceElements:Array<T>):ExtArray<T>;

declare function isExist<T>(source:Array<T>, value:T):boolean;
declare function isExist<K>(source:Map<K, Something>, value:K):boolean;

declare function notExist<T>(source:Array<T>, value:T):boolean;
declare function notExist<K>(source:Map<K, Something>, value:K):boolean;

// ] <--- NARROW & SERVICE TYPES ----


//---- LITERAL TYPES ---> [

declare type BinaryLiteral = 			0 | 1 | "0" | "1";
declare type DoubleBinaryLiteral = 		BinaryLiteral | 2 | 3 | "2" | "3";
declare type OctalLiteral = 			DoubleBinaryLiteral | 4 | 5 | 6 | 7 | "4" | "5" | "6" | "7";
declare type DecimalLiteral = 			OctalLiteral | 8 | 9 | "8" | "9";
declare type HexLiteral = 				DecimalLiteral | "a" | "b" | "c" | "d" | "e" | "f";
declare type DoubleHexLiteral = 		HexLiteral | "g" | "h" | "i" | "j" | "k" | "l" | "m" | "n" | "o" | "p" | "q" |
									   "r" | "s" | "t" | "u" | "v";
declare type TripleHexLiteral = 		DoubleHexLiteral | "w" | "x" | "y" | "z" | "A" | "B" | "C" | "D" | "E" | "F" |
									   "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" |
									   "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
declare type EngLowerLetterLiteral = 	"a" | "b" | "c" | "d" | "e" | "f" | "g" | "h" | "i" | "j" | "k" | "l" | "m" |
										"n" | "o" | "p" | "q" | "r" | "s" | "t" | "u" | "v" | "w" | "x" | "y" | "z";
declare type EngUpperLetterLiteral = 	"A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" |
										"N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z";
declare type EngLetterLiteral = 		EngLowerLetterLiteral | EngUpperLetterLiteral;
declare type Literal = 					TripleHexLiteral | EngLetterLiteral;

// ] <--- LITERAL TYPES ----


interface Global {

	plusPInt4: 		typeof plusPInt4;
	minusPInt4: 	typeof minusPInt4;
	asPInt4: 		typeof asPInt4;

	plusPInt8: 		typeof plusPInt8;
	minusPInt8: 	typeof minusPInt8;
	asPInt8: 		typeof asPInt8;

	plusPInt16: 	typeof plusPInt16;
	minusPInt16: 	typeof minusPInt16;
	asPInt16: 		typeof asPInt16;

	plusPInt32: 	typeof plusPInt32;
	minusPInt32: 	typeof minusPInt32;
	asPInt32: 		typeof asPInt32;

	plusPInt: 		typeof plusPInt;
	minusPInt: 		typeof minusPInt;
	asPInt: 		typeof asPInt;


	plusInt4: 		typeof plusInt4;
	minusInt4: 		typeof minusInt4;
	asInt4: 		typeof asInt4;

	plusInt8: 		typeof plusInt8;
	minusInt8: 		typeof minusInt8;
	asInt8: 		typeof asInt8;

	plusInt16: 		typeof plusInt16;
	minusInt16: 	typeof minusInt16;
	asInt16: 		typeof asInt16;

	plusInt32: 		typeof plusInt32;
	minusInt32: 	typeof minusInt32;
	asInt32: 		typeof asInt32;

	plusInt: 		typeof plusInt;
	minusInt: 		typeof minusInt;
	asInt: 			typeof asInt;


	plusUInt4: 		typeof plusUInt4;
	minusUInt4: 	typeof minusUInt4;
	asUInt4: 		typeof asUInt4;

	plusUInt8: 		typeof plusUInt8;
	minusUInt8: 	typeof minusUInt8;
	asUInt8: 		typeof asUInt8;

	plusUInt16: 	typeof plusUInt16;
	minusUInt16: 	typeof minusUInt16;
	asUInt16: 		typeof asUInt16;

	plusUInt32: 	typeof plusUInt32;
	minusUInt32: 	typeof minusUInt32;
	asUInt32: 		typeof asUInt32;

	plusUInt: 		typeof plusUInt;
	minusUInt: 		typeof minusUInt;
	asUInt: 		typeof asUInt;

	plusUIntNot0: 	typeof plusUIntNot0;
	minusUIntNot0: 	typeof minusUIntNot0;
	asUIntNot0: 	typeof asUIntNot0;

	asGreater0: typeof asGreater0;

	as0orGreater: typeof as0orGreater;

	asDegrees180: typeof asDegrees180;
	plusDegrees180: typeof plusDegrees180;
	minusDegrees180: typeof minusDegrees180;

	asDegrees360: typeof asDegrees360;
	plusDegrees360: typeof plusDegrees360;
	minusDegrees360: typeof minusDegrees360;

	asDegrees: typeof asDegrees;
	plusDegrees: typeof plusDegrees;
	minusDegrees: typeof minusDegrees;

	asRadians: typeof asRadians;
	plusRadians: typeof plusRadians;
	minusRadians: typeof minusRadians;

	asColorRGB: typeof asColorRGB;
	colorFromARGB: typeof colorFromARGB;
	colorFromRGBA: typeof colorFromRGBA;

	asColorARGB: typeof asColorARGB;
	colorToARGB: typeof colorToARGB;

	asColorRGBA: typeof asColorRGBA;
	colorToRGBA: typeof colorToRGBA;

	asRatio: typeof asRatio;
	addRatio: typeof addRatio;
	removeRatio: typeof removeRatio;
	multiplyRatio: typeof multiplyRatio;

	asAlpha: typeof asAlpha;
	addAlpha: typeof addAlpha;
	removeAlpha: typeof removeAlpha;
	plusAlpha: typeof plusAlpha;
	minusAlpha: typeof minusAlpha;
	multiplyAlpha: typeof multiplyAlpha;

	asPercent: typeof asPercent;
	addPercent: typeof addPercent;
	removePercent: typeof removePercent;
	plusPercent: typeof plusPercent;
	minusPercent: typeof minusPercent;
	multiplyPercent: typeof multiplyPercent;
	roundPercent: typeof roundPercent;

	asAlpha100: typeof asAlpha100;
	addAlpha100: typeof addAlpha100;
	removeAlpha100: typeof removeAlpha100;
	plusAlpha100: typeof plusAlpha100;
	minusAlpha100: typeof minusAlpha100;
	multiplyAlpha100: typeof multiplyAlpha100;

	asDefault: typeof asDefault;
	isDefined: typeof isDefined;
	isDefinedAs: typeof isDefinedAs;
	notDefined: typeof notDefined;

	isAFunction: typeof isAFunction;
	notAFunction: typeof notAFunction;

	isArray: typeof isArray;
	extArray: typeof extArray;

	isExist: typeof isExist;

	notExist: typeof notExist;
}
