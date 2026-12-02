# Onyx Effects

Experimental GNOME Shell extension for Fedora / GNOME 51.

## Features in this first build
- 24 selectable window-closing animation presets
- Enable/disable switch
- Animation duration control
- Easing selection
- GSettings-backed preferences

**Important:** This is an experimental starter release. The presets currently use GNOME actor transforms (scale, opacity, translation and rotation). They are not yet full particle/shader simulations. GNOME Shell internal window-manager hooks can change between releases; test carefully and keep a way to disable the extension.

## Install on Fedora
```bash
unzip Onyx-Effects.zip
cd Onyx-Effects
mkdir -p ~/.local/share/gnome-shell/extensions/onyx-effects@mahmud.dev
cp -r metadata.json extension.js prefs.js stylesheet.css schemas effects ~/.local/share/gnome-shell/extensions/onyx-effects@mahmud.dev/
glib-compile-schemas ~/.local/share/gnome-shell/extensions/onyx-effects@mahmud.dev/schemas
gnome-extensions enable onyx-effects@mahmud.dev
```

Open preferences:
```bash
gnome-extensions prefs onyx-effects@mahmud.dev
```

If it fails, disable it:
```bash
gnome-extensions disable onyx-effects@mahmud.dev
```

On Wayland, do not use Alt+F2 then `r` (that restart is unavailable). Log out and back in after installing or changing extension files.
