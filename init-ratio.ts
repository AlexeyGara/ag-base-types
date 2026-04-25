/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-ratio.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-02 07:02
 */

type OperateOverflowHandler<T, U = number> = (source:T, operand:U) => T;
type SourceOverflowHandler<T> = (source:number) => T;

export function init_ratio(target:Global):void {

	target.asRatio       = as_Impl;
	target.addRatio      = add_Impl<ratio>;
	target.removeRatio   = remove_Impl<ratio>;
	target.multiplyRatio = multiply_Impl<ratio>;

	target.asAlpha       = as_Impl;
	target.addAlpha      = add_Impl<alpha>;
	target.removeAlpha   = remove_Impl<alpha>;
	target.plusAlpha     = plusAlpha_Impl;
	target.minusAlpha    = minusAlpha_Impl;
	target.multiplyAlpha = multiply_Impl<alpha>;

	target.asPercent       = asPercent_Impl;
	target.addPercent      = addPercent_Impl<percent>;
	target.removePercent   = removePercent_Impl<percent>;
	target.plusPercent     = plusPercent_Impl<percent>;
	target.minusPercent    = minusPercent_Impl<percent>;
	target.multiplyPercent = multiplyPercent_Impl<percent>;
	target.roundPercent    = roundPercent_Impl;

	target.asAlpha100       = asPercent_Impl;
	target.addAlpha100      = addPercent_Impl<alpha100>;
	target.removeAlpha100   = removePercent_Impl<alpha100>;
	target.plusAlpha100     = plusPercent_Impl<alpha100>;
	target.minusAlpha100    = minusPercent_Impl<alpha100>;
	target.multiplyAlpha100 = multiplyPercent_Impl<alpha100>;
}

let tempNumValue:number = 0;

function add_Impl<T extends ratio | alpha>(
	source:T, add:T
):T {

	return source * add as T;
}

function remove_Impl<T extends ratio | alpha>(
	source:T, remove:T, handleOverflowOrThrowError?:OperateOverflowHandler<T, T> | true
):T {

	tempNumValue = source / (
		// for avoid -Infinity if 'remove' value is -0
		remove === 0
		? 0
		: remove
	);

	if(tempNumValue < 0 || /*Number.isNaN(tempNumValue)*/tempNumValue != tempNumValue) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, remove);
		}

		return 0 as T;
	}

	// condition ````tempNumValue === Number.POSITIVE_INFINITY```` as a result of division by 0 already included in this case
	if(tempNumValue > 1) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, remove);
		}

		return 1 as T;
	}

	return tempNumValue as T;
}

function multiply_Impl<T extends ratio | alpha>(
	source:T, multiplier:number, handleOverflowOrThrowError?:OperateOverflowHandler<T> | true
):T {

	if(/*Number.isNaN(multiplier)*/multiplier != multiplier) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'ratio/alpha'-typed value '${source}', but multiply-operand is '${multiplier}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}
		multiplier = 1;
	}

	tempNumValue = source * multiplier;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 0 as T;
	}

	if(tempNumValue > 1) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 1 as T;
	}

	if(tempNumValue != tempNumValue) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 0 as T;
	}

	return tempNumValue as T;
}

function plusAlpha_Impl(source:alpha, increment:alpha,
						handleOverflowOrThrowError?:OperateOverflowHandler<alpha, alpha> | true):alpha {
	tempNumValue = source + increment;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}

		return 0;
	}

	if(tempNumValue > 1) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}

		return 1;
	}

	return tempNumValue as alpha;
}

function minusAlpha_Impl(source:alpha, decrement:alpha,
						 handleOverflowOrThrowError?:OperateOverflowHandler<alpha, alpha> | true):alpha {
	tempNumValue = source - decrement;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}

		return 0;
	}

	if(tempNumValue > 1) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}

		return 1;
	}

	return tempNumValue as alpha;
}

function as_Impl<T extends ratio | alpha>(
	source:number, handleOverflowOrThrowError?:SourceOverflowHandler<T> | true):T {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'ratio/alpha'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 0 as T;
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nValue '${source}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 0 as T;
	}

	if(source > 1) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nValue '${source}' is out of range [ ${0} .. ${1.0} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 1 as T;
	}

	if(source == 0) {
		// for exclude '-0' value
		return 0 as T;
	}

	return source as T;
}

function addPercent_Impl<T extends percent | alpha100>(
	source:T, add:T
):T {

	return (source * add) / 100 as T;
}

function removePercent_Impl<T extends percent | alpha100>(
	source:T, remove:T,
	handleOverflowOrThrowError?:OperateOverflowHandler<T, T> | true
):T {
	tempNumValue = (source / (
		// for avoid -Infinity if 'remove' value is -0
		remove === 0
		? 0
		: remove
	)) * 100;

	if(tempNumValue < 0 || /*Number.isNaN(tempNumValue)*/tempNumValue != tempNumValue) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'percent/alpha100' type!\nResult value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, remove);
		}

		return 0 as T;
	}

	// condition ````tempNumValue === Number.POSITIVE_INFINITY```` as a result of division by 0 already included in this case
	if(tempNumValue > 100) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'percent/alpha100' type!\nResult value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, remove);
		}
		return 100 as T;
	}

	return tempNumValue as T;
}

function multiplyPercent_Impl<T extends percent | alpha100>(
	source:T, multiplier:number,
	handleOverflowOrThrowError?:OperateOverflowHandler<T> | true
):T {

	if(/*Number.isNaN(multiplier)*/multiplier != multiplier) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'alpha100'-typed value '${source}', but multiply-operand is '${multiplier}'.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}
		multiplier = 1;
	}

	tempNumValue = source * multiplier;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 0 as T;
	}

	if(tempNumValue > 100) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 100 as T;
	}

	if(tempNumValue != tempNumValue) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'ratio/alpha' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, multiplier);
		}

		return 0 as T;
	}

	return tempNumValue as T;
}

function plusPercent_Impl<T extends percent | alpha100>(
	source:T, increment:T,
	handleOverflowOrThrowError?:OperateOverflowHandler<T, T> | true
):T {
	tempNumValue = source + increment;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}

		return 0 as T;
	}

	if(tempNumValue > 100) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, increment);
		}

		return 100 as T;
	}

	return tempNumValue as T;
}

function minusPercent_Impl<T extends percent | alpha100>(
	source:T, decrement:T,
	handleOverflowOrThrowError?:OperateOverflowHandler<T, T> | true
):T {
	tempNumValue = source - decrement;

	if(tempNumValue < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}

		return 0 as T;
	}

	if(tempNumValue > 100) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nResult Value '${tempNumValue}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source, decrement);
		}

		return 100 as T;
	}

	return tempNumValue as T;
}

function asPercent_Impl<T extends percent | alpha100>(
	source:number, handleOverflowOrThrowError?:SourceOverflowHandler<T> | true
):T {

	if(/*Number.isNaN(source)*/source != source) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Incompatible type!\nTarget 'alpha100'-typed value '${source}' is not a number.`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 0 as T;
	}

	if(source < 0) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nValue '${source}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 0 as T;
	}

	if(source > 100) {
		if(handleOverflowOrThrowError === true) {
			throw new Error(
				`Overflow the range for 'alpha100' type!\nValue '${source}' is out of range [ ${0} .. ${100} ].`);
		}
		if(handleOverflowOrThrowError) {
			return handleOverflowOrThrowError(source);
		}

		return 100 as T;
	}

	if(source == 0) {
		// for exclude '-0' value
		return 0 as T;
	}

	return source as T;
}

function roundPercent_Impl(
	source:percent,
	floorRound?:true
):percent {
	return floorRound
		   ? source >>> 0 as percent
		   : Math.round(source) as percent;
}
