import * as BoxPointer from 'resource:///org/gnome/shell/ui/boxpointer.js';
import { VERSION } from '../misc/compatibility.js';

type PopupAnimation = (typeof BoxPointer.PopupAnimation)[keyof typeof BoxPointer.PopupAnimation];

type LegacyPopupMenu = {
	open(animation?: PopupAnimation): unknown;
	close(animation?: PopupAnimation): unknown;
};

function optionsForShell51(animation: PopupAnimation): { animate: boolean; fadeOnly?: boolean } {
	return {
		animate: animation !== BoxPointer.PopupAnimation.NONE,
		...(animation === BoxPointer.PopupAnimation.FADE ? { fadeOnly: true } : {}),
	};
}

export function openPopupMenu(menu: LegacyPopupMenu, animation: PopupAnimation): void {
	if (VERSION >= 51) {
		// Shell 51 changed PopupMenu.open() from an animation enum to an options object.
		Reflect.apply(menu.open, menu, [optionsForShell51(animation)]);
		return;
	}

	menu.open(animation);
}

export function closePopupMenu(menu: LegacyPopupMenu, animation: PopupAnimation): void {
	if (VERSION >= 51) {
		// Shell 51 changed PopupMenu.close() from an animation enum to an options object.
		Reflect.apply(menu.close, menu, [optionsForShell51(animation)]);
		return;
	}

	menu.close(animation);
}
