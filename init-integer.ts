/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-integer.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-08 12:05
 */

type OperateOverflowHandler<T> = (source:T, operand:number) => T;
type SourceOverflowHandler<T> = (source:number) => T;

export function init_integer(target:Global):void {

	target.plusPInt = (
		source:pint, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint> | true
	):pint => _plusInteger(source, increment,
						   0,
						   9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.minusPInt = (
		source:pint, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint> | true
	):pint => _minusInteger(source, decrement,
							0,
							9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.asPInt = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<pint> | true
	):pint => _asInteger(source,
						 0,
						 9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.plusPInt4 = (
		source:pint4, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint4> | true
	):pint4 => _plusInteger(source, increment,
							0,
							0x7, handleOverflowOrThrowError);

	target.minusPInt4 = (
		source:pint4, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint4> | true
	):pint4 => _minusInteger(source, decrement,
							 0,
							 0x7, handleOverflowOrThrowError);

	target.asPInt4 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<pint4> | true
	):pint4 => _asInteger(source,
						  0,
						  0x7, handleOverflowOrThrowError);

	target.plusPInt8 = (
		source:pint8, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint8> | true
	):pint8 => _plusInteger(source, increment,
							0,
							0x7F, handleOverflowOrThrowError);

	target.minusPInt8 = (
		source:pint8, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint8> | true
	):pint8 => _minusInteger(source, decrement,
							 0,
							 0x7F, handleOverflowOrThrowError);

	target.asPInt8 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<pint8> | true
	):pint8 => _asInteger(source,
						  0,
						  0x7F, handleOverflowOrThrowError);

	target.plusPInt16 = (
		source:pint16, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint16> | true
	):pint16 => _plusInteger(source, increment,
							 0,
							 0x7FFF, handleOverflowOrThrowError);

	target.minusPInt16 = (
		source:pint16, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint16> | true
	):pint16 => _minusInteger(source, decrement,
							  0,
							  0x7FFF, handleOverflowOrThrowError);

	target.asPInt16 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<pint16> | true
	):pint16 => _asInteger(source,
						   0,
						   0x7FFF, handleOverflowOrThrowError);

	target.plusPInt32 = (
		source:pint32, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint32> | true
	):pint32 => _plusInteger(source, increment,
							 0,
							 0x7FFFFFFF, handleOverflowOrThrowError);

	target.minusPInt32 = (
		source:pint32, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<pint32> | true
	):pint32 => _minusInteger(source, decrement,
							  0,
							  0x7FFFFFFF, handleOverflowOrThrowError);

	target.asPInt32 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<pint32> | true
	):pint32 => _asInteger(source,
						   0,
						   0x7FFFFFFF, handleOverflowOrThrowError);

	target.plusUInt = (
		source:uint, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint> | true
	):uint => _plusInteger(source, increment,
						   0,
						   9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.minusUInt = (
		source:uint, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint> | true
	):uint => _minusInteger(source, decrement,
							0,
							9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.asUInt = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uint> | true
	):uint => _asInteger(source,
						 0,
						 9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.plusUInt4 = (
		source:uint4, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint4> | true
	):uint4 => _plusInteger(source, increment,
							0,
							0xF, handleOverflowOrThrowError);

	target.minusUInt4 = (
		source:uint4, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint4> | true
	):uint4 => _minusInteger(source, decrement,
							 0,
							 0xF, handleOverflowOrThrowError);

	target.asUInt4 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uint4> | true
	):uint4 => _asInteger(source,
						  0,
						  0xF, handleOverflowOrThrowError);

	target.plusUInt8 = (
		source:uint8, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint8> | true
	):uint8 => _plusInteger(source, increment,
							0,
							0xFF, handleOverflowOrThrowError);

	target.minusUInt8 = (
		source:uint8, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint8> | true
	):uint8 => _minusInteger(source, decrement,
							 0,
							 0xFF, handleOverflowOrThrowError);

	target.asUInt8 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uint8> | true
	):uint8 => _asInteger(source,
						  0,
						  0xFF, handleOverflowOrThrowError);

	target.plusUInt16 = (
		source:uint16, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint16> | true
	):uint16 => _plusInteger(source, increment,
							 0,
							 0xFFFF, handleOverflowOrThrowError);

	target.minusUInt16 = (
		source:uint16, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint16> | true
	):uint16 => _minusInteger(source, decrement,
							  0,
							  0xFFFF, handleOverflowOrThrowError);

	target.asUInt16 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uint16> | true
	):uint16 => _asInteger(source,
						   0,
						   0xFFFF, handleOverflowOrThrowError);

	target.plusUInt32 = (
		source:uint32, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint32> | true
	):uint32 => _plusInteger(source, increment,
							 0,
							 0xFFFFFFFF, handleOverflowOrThrowError);

	target.minusUInt32 = (
		source:uint32, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uint32> | true
	):uint32 => _minusInteger(source, decrement,
							  0,
							  0xFFFFFFFF, handleOverflowOrThrowError);

	target.asUInt32 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uint32> | true
	):uint32 => _asInteger(source,
						   0,
						   0xFFFFFFFF, handleOverflowOrThrowError);

	target.plusUIntNot0 = (
		source:uintMoreZero, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<uintMoreZero> | true
	):uintMoreZero => _plusInteger(source, increment,
								   1,
								   9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.minusUIntNot0 = (
		source:uintMoreZero, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<uintMoreZero> | true
	):uintMoreZero => _minusInteger(source, decrement,
									1,
									9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.asUIntNot0 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<uintMoreZero> | true
	):uintMoreZero => _asInteger(source,
								 1,
								 9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.plusInt = (
		source:int, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<int> | true
	):int => _plusInteger(source, increment,
						  -9007199254740991/*Number.MIN_SAFE_INTEGER*/,
						  9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.minusInt = (
		source:int, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<int> | true
	):int => _minusInteger(source, decrement,
						   -9007199254740991/*Number.MIN_SAFE_INTEGER*/,
						   9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.asInt = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<int> | true
	):int => _asInteger(source,
						-9007199254740991/*Number.MIN_SAFE_INTEGER*/,
						9007199254740991/*Number.MAX_SAFE_INTEGER*/, handleOverflowOrThrowError);

	target.plusInt4 = (
		source:int4, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<int4> | true
	):int4 => _plusInteger(source, increment,
						   -0x8,
						   0x7, handleOverflowOrThrowError);

	target.minusInt4 = (
		source:int4, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<int4> | true
	):int4 => _minusInteger(source, decrement,
							-0x8,
							0x7, handleOverflowOrThrowError);

	target.asInt4 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<int4> | true
	):int4 => _asInteger(source,
						 -0x8,
						 0x7, handleOverflowOrThrowError);

	target.plusInt8 = (
		source:int8, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<int8> | true
	):int8 => _plusInteger(source, increment,
						   -0x80,
						   0x7F, handleOverflowOrThrowError);

	target.minusInt8 = (
		source:int8, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<int8> | true
	):int8 => _minusInteger(source, decrement,
							-0x80,
							0x7F, handleOverflowOrThrowError);

	target.asInt8 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<int8> | true
	):int8 => _asInteger(source,
						 -0x80,
						 0x7F, handleOverflowOrThrowError);

	target.plusInt16 = (
		source:int16, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<int16> | true
	):int16 => _plusInteger(source, increment,
							-0x8000,
							0x7FFF, handleOverflowOrThrowError);

	target.minusInt16 = (
		source:int16, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<int16> | true
	):int16 => _minusInteger(source, decrement,
							 -0x8000,
							 0x7FFF, handleOverflowOrThrowError);

	target.asInt16 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<int16> | true
	):int16 => _asInteger(source,
						  -0x8000,
						  0x7FFF, handleOverflowOrThrowError);

	target.plusInt32 = (
		source:int32, increment:number, handleOverflowOrThrowError?:OperateOverflowHandler<int32> | true
	):int32 => _plusInteger(source, increment,
							-0x80000000,
							0x7FFFFFFF, handleOverflowOrThrowError);

	target.minusInt32 = (
		source:int32, decrement:number, handleOverflowOrThrowError?:OperateOverflowHandler<int32> | true
	):int32 => _minusInteger(source, decrement,
							 -0x80000000,
							 0x7FFFFFFF, handleOverflowOrThrowError);

	target.asInt32 = (
		source:number, handleOverflowOrThrowError?:SourceOverflowHandler<int32> | true
	):int32 => _asInteger(source,
						  -0x80000000,
						  0x7FFFFFFF, handleOverflowOrThrowError);
}

let tempNumValue:number = 0;

function _plusInteger<T extends integer>(source:T, increasingBy:number, lowerLimit:T, upperLimit:T,
										 handleOverflowOrThrowError?:OperateOverflowHandler<T> | true):T {

	if(!Number.isSafeInteger(increasingBy)) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget typed value is '${source}', but plus-operand is '${increasingBy}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increasingBy);
		}
		if(/*Number.isNaN(increasingBy)*/increasingBy != increasingBy) {
			increasingBy = 0;
		}
		else {
			increasingBy = increasingBy < 0 ? Math.ceil(increasingBy) : Math.floor(increasingBy);
		}
	}

	tempNumValue = source + increasingBy;

	if(tempNumValue > upperLimit || tempNumValue < lowerLimit) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for integer type!\nResult incremented value '${tempNumValue}' is out of range [ ${lowerLimit} .. ${upperLimit} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increasingBy);
		}
		tempNumValue = Math.max(Math.min(tempNumValue, upperLimit), lowerLimit);
	}

	return tempNumValue as T;
}

function _minusInteger<T extends integer>(source:T, decreasingBy:number, lowerLimit:T, upperLimit:T,
										  handleOverflowOrThrowError?:OperateOverflowHandler<T> | true):T {

	if(!Number.isSafeInteger(decreasingBy)) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget typed value is '${source}', but minus-operand is '${decreasingBy}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decreasingBy);
		}
		if(/*Number.isNaN(decreasingBy)*/decreasingBy != decreasingBy) {
			decreasingBy = 0;
		}
		else {
			decreasingBy = decreasingBy < 0 ? Math.ceil(decreasingBy) : Math.floor(decreasingBy);
		}
	}

	tempNumValue = source - decreasingBy;

	if(tempNumValue > upperLimit || tempNumValue < lowerLimit) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for integer type!\nResult decremented value '${tempNumValue}' is out of range [ ${lowerLimit} .. ${upperLimit} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decreasingBy);
		}
		tempNumValue = Math.max(Math.min(tempNumValue, upperLimit), lowerLimit);
	}

	return tempNumValue as T;
}

function _asInteger<T extends integer>(source:number, lowerLimit:T, upperLimit:T,
									   handleOverflowOrThrowError?:SourceOverflowHandler<T> | true):T {

	if(!Number.isSafeInteger(source)) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget typed value '${source}' is not a valid.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		if(/*Number.isNaN(source)*/source != source) {
			source = 0;
		}
		else {
			source = source < 0 ? Math.ceil(source) : Math.floor(source);
		}
	}

	if(source > upperLimit || source < lowerLimit) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for integer type!\nValue '${source}' is out of range [ ${lowerLimit} .. ${upperLimit} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = Math.max(Math.min(source, upperLimit), lowerLimit);
	}

	if(source === 0) {
		// for avoid negative zero
		source = 0;
	}

	return source as T;
}
