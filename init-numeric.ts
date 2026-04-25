/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-numeric.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-02 06:50
 */

type OverflowHandler<T> = (source:number) => T;

export function init_numeric(target:Global):void {

	target.asGreater0 = asGreater0_Impl;

	target.as0orGreater = as0orGreater_Impl;
}

function asGreater0_Impl(source:number,
						 handleOverflowOrThrowError?:OverflowHandler<numberMoreZero> | true):numberMoreZero {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'numberMoreZero'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	if(source <= 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'numberZeroOrMore' type!\nValue '${source}' is out of range [ >${0} .. Number.MAX_VALUE ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 1;
	}

	return source as numberMoreZero;
}

function as0orGreater_Impl(source:number,
						   handleOverflowOrThrowError?:OverflowHandler<numberZeroOrMore> | true):numberZeroOrMore {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'numberZeroOrMore'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'numberZeroOrMore' type!\nValue '${source}' is out of range [ ${0} .. Number.MAX_VALUE ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	return source as numberZeroOrMore;
}
