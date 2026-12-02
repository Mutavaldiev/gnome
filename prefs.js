import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import Gio from 'gi://Gio';
import {ExtensionPreferences} from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const EFFECTS = [
    ['fire', 'Fire'], ['smoke', 'Smoke'], ['explosion', 'Explosion'],
    ['implode', 'Implode'], ['water', 'Water'], ['ripple', 'Ripple'],
    ['bubble', 'Bubble'], ['wave', 'Wave'], ['electric', 'Electric'],
    ['lightning', 'Lightning'], ['plasma', 'Plasma'], ['energy', 'Energy'],
    ['glass', 'Glass'], ['shatter', 'Shatter'], ['crystal', 'Crystal'],
    ['pixelate', 'Pixelate'], ['matrix', 'Matrix'], ['portal', 'Portal'],
    ['galaxy', 'Galaxy'], ['vortex', 'Vortex'], ['magic', 'Magic'],
    ['ink', 'Ink'], ['snow', 'Snow'], ['dissolve', 'Dissolve'],
];

export default class OnyxEffectsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        window.set_default_size(520, 620);

        const page = new Adw.PreferencesPage({
            title: 'Effects',
            icon_name: 'preferences-desktop-effects-symbolic',
        });
        window.add(page);

        const mainGroup = new Adw.PreferencesGroup({
            title: 'Onyx Effects',
            description: 'Customize window closing animations.',
        });
        page.add(mainGroup);

        const enabled = new Adw.SwitchRow({
            title: 'Enable effects',
            subtitle: 'Turn Onyx window animations on or off',
        });
        settings.bind('enabled', enabled, 'active',  Gio.SettingsBindFlags.DEFAULT);
        mainGroup.add(enabled);

        const effect = new Adw.ComboRow({
            title: 'Closing effect',
            subtitle: 'Choose one of the 24 built-in animation presets',
            model: Gtk.StringList.new(EFFECTS.map(([, label]) => label)),
        });
        const current = EFFECTS.findIndex(([id]) => id === settings.get_string('effect'));
        effect.selected = Math.max(0, current);
        effect.connect('notify::selected', () => {
            const selected = EFFECTS[effect.selected]?.[0] ?? 'fire';
            settings.set_string('effect', selected);
        });
        mainGroup.add(effect);

        const duration = new Adw.SpinRow({
            title: 'Animation duration',
            subtitle: 'Longer animations are more noticeable',
            adjustment: new Gtk.Adjustment({
                lower: 150, upper: 1500, step_increment: 50,
                page_increment: 100, value: settings.get_int('duration'),
            }),
        });
        duration.connect('notify::value', () => {
            settings.set_int('duration', Math.round(duration.value));
        });
        mainGroup.add(duration);

        const mode = new Adw.ComboRow({
            title: 'Animation easing',
            model: Gtk.StringList.new(['Ease out', 'Ease in', 'Linear']),
        });
        const modes = ['ease-out', 'ease-in', 'linear'];
        mode.selected = Math.max(0, modes.indexOf(settings.get_string('animation-mode')));
        mode.connect('notify::selected', () => {
            settings.set_string('animation-mode', modes[mode.selected] ?? 'ease-out');
        });
        mainGroup.add(mode);

        const info = new Adw.PreferencesGroup({
            title: 'About',
            description: 'Onyx Effects is an experimental community extension. The first build provides 24 transform-based closing presets. Advanced particle and shader effects will be added in later releases.',
        });
        page.add(info);
    }
}
