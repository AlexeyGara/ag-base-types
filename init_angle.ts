/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init_angle.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-02 06:58
 */

type OperateOverflowHandler<T> = (source:T, operand:number) => T;
type SourceOverflowHandler<T> = (source:number) => T;

export function init_angle(target:Global):void {

	target.asDegrees180    = asDegrees180_Impl;
	target.plusDegrees180  = plusDegrees180_Impl;
	target.minusDegrees180 = minusDegrees180_Impl;

	target.asDegrees360    = asDegrees360_Impl;
	target.plusDegrees360  = plusDegrees360_Impl;
	target.minusDegrees360 = minusDegrees360_Impl;

	target.asDegrees    = asDegrees_Impl;
	target.plusDegrees  = plusDegrees_Impl;
	target.minusDegrees = minusDegrees_Impl;

	target.asRadians    = asRadians_Impl;
	target.plusRadians  = plusRadians_Impl;
	target.minusRadians = minusRadians_Impl;
}

function plusDegrees180_Impl(source:degrees180, increment:number,
							 handleOverflowOrThrowError?:OperateOverflowHandler<degrees180> | true):degrees180 {

	if(/*Number.isNaN(increment)*/increment != increment) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees180'-typed value is '${source}', but plus-operand is '${increment}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}
		increment = 0;
	}

	return asDegrees180_Impl(source + increment);
}

function minusDegrees180_Impl(source:degrees180, decrement:number,
							  handleOverflowOrThrowError?:OperateOverflowHandler<degrees180> | true):degrees180 {

	if(/*Number.isNaN(decrement)*/decrement != decrement) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees180'-typed value is '${source}', but minus-operand is '${decrement}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}
		decrement = 0;
	}

	return asDegrees180_Impl(source - decrement);
}

function plusDegrees360_Impl(source:degrees360, increment:number,
							 handleOverflowOrThrowError?:OperateOverflowHandler<degrees360> | true):degrees360 {

	if(/*Number.isNaN(increment)*/increment != increment) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees360'-typed value is '${source}', but plus-operand is '${increment}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}
		increment = 0;
	}

	return asDegrees360_Impl(source + increment);
}

function minusDegrees360_Impl(source:degrees360, decrement:number,
							  handleOverflowOrThrowError?:OperateOverflowHandler<degrees360> | true):degrees360 {

	if(/*Number.isNaN(decrement)*/decrement != decrement) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees360'-typed value is '${source}', but minus-operand is '${decrement}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}
		decrement = 0;
	}

	return asDegrees360_Impl(source - decrement);
}

function plusDegrees_Impl(source:degrees, increment:number,
						  handleOverflowOrThrowError?:OperateOverflowHandler<degrees> | true):degrees {

	if(/*Number.isNaN(increment)*/increment != increment) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees'-typed value is '${source}', but plus-operand is '${increment}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}
		increment = 0;
	}

	return source + increment as degrees;
}

function minusDegrees_Impl(source:degrees, decrement:number,
						   handleOverflowOrThrowError?:OperateOverflowHandler<degrees> | true):degrees {

	if(/*Number.isNaN(decrement)*/decrement != decrement) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'degrees'-typed value is '${source}', but minus-operand is '${decrement}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}
		decrement = 0;
	}

	return source - decrement as degrees;
}

function plusRadians_Impl(source:radians, increment:number,
						  handleOverflowOrThrowError?:OperateOverflowHandler<radians> | true):radians {

	if(/*Number.isNaN(increment)*/increment != increment) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'radians'-typed value is '${source}', but plus-operand is '${increment}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}
		increment = 0;
	}

	return asRadians_Impl(source + increment);
}

function minusRadians_Impl(source:radians, decrement:number,
						   handleOverflowOrThrowError?:OperateOverflowHandler<radians> | true):radians {

	if(/*Number.isNaN(decrement)*/decrement != decrement) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible types!\nTarget 'radians'-typed value is '${source}', but minus-operand is '${decrement}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}
		decrement = 0;
	}

	return asRadians_Impl(source - decrement);
}

function asDegrees180_Impl(source:number,
						   handleOverflowOrThrowError?:SourceOverflowHandler<degrees180> | true):degrees180 {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'degrees180'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	if(source > 180) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ >${-180} .. ${180} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= 360;
		if(source > 180) {
			source = source - 360;
		}
	}

	if(source <= -180) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ >${-180} .. ${180} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= 360;
		if(source <= -180) {
			source = 360 + source;
		}
	}

	return source as degrees180;
}

function asDegrees360_Impl(source:number,
						   handleOverflowOrThrowError?:SourceOverflowHandler<degrees360> | true):degrees360 {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'degrees360'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	if(source >= 360) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ ${0} .. <${360} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= 360;
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ ${0} .. <${360} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= 360;
		if(source < 0) {
			source = 360 + source;
		}
	}

	return source as degrees360;
}

function asDegrees_Impl(source:number, handleOverflowOrThrowError?:SourceOverflowHandler<degrees> | true):degrees {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'degrees'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	return source as degrees;
}

function asRadians_Impl(source:number, handleOverflowOrThrowError?:SourceOverflowHandler<radians> | true):radians {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'radians'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source = 0;
	}

	if(source >= Math.PI * 2) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ >-2*PI .. 2*PI ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= Math.PI * 2;
	}

	if(source <= 0 - Math.PI * 2) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for degrees type!\nValue '${source}' is out of range [ >-2*PI .. 2*PI ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}
		source %= Math.PI * 2;
	}

	return source as radians;
}
