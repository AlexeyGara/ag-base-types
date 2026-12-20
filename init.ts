/*
 * Copyright © 2026 Alexey Gara (www.github.com/AlexeyGara)
 * Licensed under the MIT License.
 * See LICENSE file in the project root for full license information.
 * Project: AG-Base-Types
 * File: init.ts
 * Path:
 * Author: alexeygara
 * Last modified: 2026-04-27 00:14
 */

import { init_color }   from "./init-color";
import { init_integer } from "./init-integer";
import { init_numeric } from "./init-numeric";
import { init_ratio }   from "./init-ratio";
import { init_utils }   from "./init-utils";
import { init_angle }   from "./init_angle";

/** Installs the base type helpers on the target and returns that same object. */
export function init<T extends object>(target:T):T & Global {

	const api = target as T & Global;

	init_integer(api);
	init_numeric(api);
	init_angle(api);
	init_color(api);
	init_ratio(api);
	init_utils(api);
	return api;
}

export default init;
