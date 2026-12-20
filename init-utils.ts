/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init-utils.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-05-02 07:04
 */

export function init_utils(target:Global):void {

	target.asDefault = asDefault_Impl;
	target.isDefined = isDefined_Impl;
	target.isDefinedAs = isDefinedAs_Impl;
	target.notDefined = notDefined_Impl;

	target.isAFunction = isAFunction_Impl;
	target.notAFunction = notAFunction_Impl;

	target.isArray = isArray_Impl;
	target.extArray = extArray_Impl;

	target.isExist = isExist_Impl;
	target.notExist = notExist_Impl;
}

function asDefault_Impl<T>(object:T|Empty, defaultValue:NotEmpty<T>):NotEmpty<T> {

	if(object !== object || object === null || object === undefined || object === 0 || object === '' ||
	   (typeof object === "number" && !Number.isFinite(object))) {
		return defaultValue as NotEmpty<T>;
	}

	return object as NotEmpty<T>;
}

function isDefined_Impl<T>(object:T|Empty):object is NotEmpty<T> {

	return object !== null && object !== undefined && object !== 0 && object !== '' && object === object;
}

function isDefinedAs_Impl<T>(object:NotEmpty<T>|Empty):object is NotEmpty<T> {

	return object !== null && object !== undefined && object !== 0 && object !== '' && object === object;
}

function notDefined_Impl<T>(object:T|Empty):object is never {

	return object !== object || object === null || object === undefined || object === 0 || object === '';
}

function isAFunction_Impl<T extends AnyFunction = AnyFunction>(func:unknown):func is T {

	// return Object.prototype.toString.call(arg) === "[object Function]";
	return typeof func === "function";
}

function notAFunction_Impl(func:unknown):boolean {

	// return Object.prototype.toString.call(arg) !== "[object Function]";
	return typeof func !== "function";
}

function isArray_Impl<T>(arg:T|Array<T>|Empty):arg is Array<T> {

	// return Object.prototype.toString.call(arg) === "[object Array]"; // 735ms on tests
	return arg instanceof Array; // 651ms on tests
}

function extArray_Impl<T>(source:T|Array<T>, ...sourceElements:Array<T>):ExtArray<T> {

	if(/* isArray(source) */source instanceof Array) {
		return source as ExtArray<T>;
	}

	return [source, ...sourceElements] as ExtArray<T>;
}

if(typeof Array.isArray !== "function") {
	Array.isArray = isArray_Impl;
}

if(!('last' in Array.prototype) || notAFunction(Array.prototype.last)) {
	// eslint-disable-next-line no-extend-native
	Object.defineProperty(Array.prototype, "last", {
		value: function () {
			return this.length > 0 ? this[this.length - 1] : undefined;
		}
	});
}

if(!('first' in Array.prototype) || notAFunction(Array.prototype.first)) {
	// eslint-disable-next-line no-extend-native
	Object.defineProperty(Array.prototype, "first", {
		value: function () {
			return this.length > 0 ? this[0] : undefined;
		}
	});
}

function isExist_Impl<T>(source:Array<T>, value:T):boolean
function isExist_Impl<K>(source:Map<K, Something>, key:K):boolean
function isExist_Impl<T>(source:OrNull<Array<T>|Map<T, Something>>, valueOrKey:T):boolean {

	if(!source || typeof source !== "object" ||
	   /* notDefined(value) */(valueOrKey !== valueOrKey || valueOrKey === null || valueOrKey === undefined)) {
		return false;
	}

	if(/* __isArray__(source) */(source instanceof Array)) {// eslint-disable-line no-extra-parens
		return source.includes(valueOrKey);
	}

	return source.has(valueOrKey);
}

function notExist_Impl<T>(source:Array<T>, value:T):boolean
function notExist_Impl<K>(source:Map<K, Something>, key:K):boolean
function notExist_Impl<T>(source:OrNull<Array<T>|Map<T, Something>>, valueOrKey:T):boolean {

	if(!source || typeof source !== "object" ||
	   /* notDefined(value) */(valueOrKey !== valueOrKey || valueOrKey === null || valueOrKey === undefined)) {
		return true;
	}

	if(/* __isArray__(source) */(source instanceof Array)) {// eslint-disable-line no-extra-parens
		return !source.includes(valueOrKey);
	}

	return !source.has(valueOrKey);
}
