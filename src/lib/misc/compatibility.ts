import St from 'gi://St';
import * as Config from 'resource:///org/gnome/shell/misc/config.js';

export const VERSION: number = Number(Config.PACKAGE_VERSION.split('.')[0]);

/**
 * Shell 51 renamed St.ButtonMask.ONE/TWO/THREE to PRIMARY/MIDDLE/SECONDARY and
 * logs a deprecation warning whenever the old names are read; older shells only
 * have the old names. Check with `in` so the deprecated getters are never hit.
 */
export const ButtonMask: { PRIMARY: St.ButtonMask; MIDDLE: St.ButtonMask; SECONDARY: St.ButtonMask } =
	'PRIMARY' in St.ButtonMask
		? {
				PRIMARY: Reflect.get(St.ButtonMask, 'PRIMARY') as St.ButtonMask,
				MIDDLE: Reflect.get(St.ButtonMask, 'MIDDLE') as St.ButtonMask,
				SECONDARY: Reflect.get(St.ButtonMask, 'SECONDARY') as St.ButtonMask,
			}
		: {
				PRIMARY: St.ButtonMask.ONE,
				MIDDLE: St.ButtonMask.TWO,
				SECONDARY: St.ButtonMask.THREE,
			};
