const Applet = imports.ui.applet;
const Gio = imports.gi.Gio;
const Settings = imports.ui.settings;

function MyApplet(metadata, orientation, panel_height, instance_id) {
    this._init(metadata, orientation, panel_height, instance_id);
}

MyApplet.prototype = {
    __proto__: Applet.TextIconApplet.prototype,

    _init: function (metadata, orientation, panel_height, instance_id) {
        Applet.TextIconApplet.prototype._init.call(this, orientation, panel_height, instance_id);

        // Opciones configurables desde el panel de ajustes del applet
        this.settings = new Settings.AppletSettings(this, metadata.uuid, instance_id);
        this.settings.bind("url",     "url",     () => this._refresh());
        this.settings.bind("label",   "label",   () => this._refresh());
        this.settings.bind("tooltip", "tooltip", () => this._refresh());
        this.settings.bind("icon",    "icon",    () => this._refresh());

        this._refresh();
    },

    // Aplica icono, etiqueta y tooltip segun la configuracion actual
    _refresh: function () {
        this.set_applet_icon_symbolic_name(this.icon || "dialog-password");
        this.set_applet_label(this.label || "");
        this.set_applet_tooltip(this.tooltip || "");
    },

    // Abre la URL en el navegador predeterminado al hacer clic
    on_applet_clicked: function () {
        if (this.url) {
            Gio.app_info_launch_default_for_uri(this.url, null);
        }
    }
};

function main(metadata, orientation, panel_height, instance_id) {
    return new MyApplet(metadata, orientation, panel_height, instance_id);
}
