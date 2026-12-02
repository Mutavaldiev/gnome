import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const EFFECTS = {
    fire:       {opacity: 0, scale_x: 0.82, scale_y: 0.55, translation_y: 24},
    smoke:      {opacity: 0, scale_x: 1.12, scale_y: 0.88, translation_y: -18},
    explosion:  {opacity: 0, scale_x: 1.45, scale_y: 1.45},
    implode:    {opacity: 0, scale_x: 0.02, scale_y: 0.02},
    water:      {opacity: 0, scale_x: 1.18, scale_y: 0.82},
    ripple:     {opacity: 0, scale_x: 1.28, scale_y: 1.28},
    bubble:     {opacity: 0, scale_x: 0.45, scale_y: 0.45, translation_y: -35},
    wave:       {opacity: 0, scale_x: 1.25, scale_y: 0.72, translation_x: 35},
    electric:   {opacity: 0, scale_x: 0.92, scale_y: 1.12, translation_x: 16},
    lightning:  {opacity: 0, scale_x: 0.08, scale_y: 1.0},
    plasma:     {opacity: 0, scale_x: 1.35, scale_y: 0.35},
    energy:     {opacity: 0, scale_x: 0.15, scale_y: 0.15, rotation_angle_z: 18},
    glass:      {opacity: 0, scale_x: 1.08, scale_y: 1.08, rotation_angle_z: 4},
    shatter:    {opacity: 0, scale_x: 1.35, scale_y: 0.65, rotation_angle_z: -8},
    crystal:    {opacity: 0, scale_x: 0.7, scale_y: 1.25, rotation_angle_z: 10},
    pixelate:   {opacity: 0, scale_x: 0.12, scale_y: 0.12},
    matrix:     {opacity: 0, scale_x: 0.75, scale_y: 0.08, translation_y: 20},
    portal:     {opacity: 0, scale_x: 0.03, scale_y: 0.03, rotation_angle_z: 90},
    galaxy:     {opacity: 0, scale_x: 0.2, scale_y: 0.2, rotation_angle_z: 180},
    vortex:     {opacity: 0, scale_x: 0.06, scale_y: 0.9, rotation_angle_z: 45},
    magic:      {opacity: 0, scale_x: 0.4, scale_y: 0.4, translation_y: -50},
    ink:        {opacity: 0, scale_x: 1.3, scale_y: 0.25},
    snow:       {opacity: 0, scale_x: 0.65, scale_y: 0.65, translation_y: 45},
    dissolve:   {opacity: 0, scale_x: 0.9, scale_y: 0.9, translation_y: 12},
};

export default class OnyxEffectsExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._originalDestroy = Main.wm._destroyWindow;
        const extension = this;

        Main.wm._destroyWindow = function (actor, ...args) {
            try {
                if (!extension._settings.get_boolean('enabled') ||
                    !actor || actor._onyxAnimating)
                    return extension._originalDestroy.call(this, actor, ...args);

                actor._onyxAnimating = true;
                const effectName = extension._settings.get_string('effect');
                const preset = EFFECTS[effectName] ?? EFFECTS.fire;
                const duration = extension._settings.get_int('duration');
                const mode = extension._settings.get_string('animation-mode');
                const easing = mode === 'linear'
                    ? Clutter.AnimationMode.LINEAR
                    : mode === 'ease-in'
                        ? Clutter.AnimationMode.EASE_IN_CUBIC
                        : Clutter.AnimationMode.EASE_OUT_CUBIC;

                const finalState = {...preset};
                finalState.duration = duration;
                finalState.mode = easing;
                finalState.onComplete = () => {
                    try {
                        actor.opacity = 255;
                        actor.scale_x = 1;
                        actor.scale_y = 1;
                        actor.translation_x = 0;
                        actor.translation_y = 0;
                        actor.rotation_angle_z = 0;
                        extension._originalDestroy.call(Main.wm, actor, ...args);
                    } catch (e) {
                        extension._originalDestroy.call(Main.wm, actor, ...args);
                    }
                };
                actor.ease(finalState);
            } catch (e) {
                extension._originalDestroy.call(this, actor, ...args);
            }
        };

        this._settingsChangedId = this._settings.connect('changed::enabled', () => {});
    }

    disable() {
        if (Main.wm._destroyWindow !== this._originalDestroy)
            Main.wm._destroyWindow = this._originalDestroy;
        if (this._settings && this._settingsChangedId)
            this._settings.disconnect(this._settingsChangedId);
        this._settingsChangedId = 0;
        this._settings = null;
        this._originalDestroy = null;
    }
}
