/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-color.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-02 07:00
 */

type OverflowHandler<T> = (source:number) => T;

export function init_color(target:Global):void {

	target.asColorRGB    = asColorRGB_Impl;
	target.colorFromARGB = colorFromARGB_Impl;
	target.colorFromRGBA = colorFromRGBA_Impl;

	target.asColorARGB = asColor32_Impl;
	target.colorToARGB = colorToARGB_Impl;

	target.asColorRGBA = asColor32_Impl;
	target.colorToRGBA = colorToRGBA_Impl;
}

function colorFromARGB_Impl(source:colorARGB):colorRGB {

	return (source << 8) >>> 8 as colorRGB;
}

function colorFromRGBA_Impl(source:colorRGBA):colorRGB {

	return source >>> 8 as colorRGB;
}

function colorToARGB_Impl(source:colorRGB, alpha:alpha = 1):colorARGB {

	const a = Math.round(alpha * 255);

	return (a << 24 | source) >>> 0 as colorARGB;
}

function colorToRGBA_Impl(source:colorRGB, alpha:alpha = 1):colorRGBA {

	const a = Math.round(alpha * 255);

	return ((source << 8) | a) >>> 0 as colorRGBA;
}

function asColorRGB_Impl(source:number, handleOverflowOrThrowError?:OverflowHandler<colorRGB> | true):colorRGB {

	if(!Number.isSafeInteger(source)) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'colorRGB'-typed value '${source}' is not a valid.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		if(/*Number.isNaN(source)*/source != source) {
			return 0;
		}

		// round float to unsigned integer:
		// round case (for take to account a POSITIVE INFINITY) instead ''''source = source >>> 0;''''
		source = source < 0 ? Math.ceil(source) : Math.floor(source);
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'colorRGB' type!\nValue '${source}' is out of range [ ${0} .. ${0xFFFFFF} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		return 0;
	}

	if(source > 0xFFFFFF) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'colorRGB' type!\nValue '${source}' is out of range [ ${0} .. ${0xFFFFFF} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		return 0xFFFFFF;
	}

	return source >>> 0 as colorRGB;
}

function asColor32_Impl<T extends colorARGB | colorRGBA>(
	source:number, handleOverflowOrThrowError?:OverflowHandler<T> | true):T {

	if(!Number.isSafeInteger(source)) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'color32'-typed value '${source}' is not a valid.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		if(/*Number.isNaN(source)*/source != source) {
			return 0 as T;
		}

		// round float to unsigned integer:
		// round case (for take to account a POSITIVE INFINITY) instead ''''source = source >>> 0;''''
		source = source < 0 ? Math.ceil(source) : Math.floor(source);
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'color32' type!\nValue '${source}' is out of range [ ${0} .. ${0xFFFFFFFF} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		return 0 as T;
	}

	if(source > 0xFFFFFFFF) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'color32' type!\nValue '${source}' is out of range [ ${0} .. ${0xFFFFFFFF} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		return 0xFFFFFFFF as T;
	}

	return source >>> 0 as T;
}
