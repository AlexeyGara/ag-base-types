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

export function init(global:object):void {

	const target:Global = global as Global;

	init_integer(target);
	init_numeric(target);
	init_angle(target);
	init_color(target);
	init_ratio(target);
	init_utils(target);
}

export default init;
