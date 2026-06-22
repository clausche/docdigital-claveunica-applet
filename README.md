# Lanzador de URL — Applet para Cinnamon (Linux Mint)

Un applet sencillo para el panel de **Cinnamon** que abre una URL configurable en
tu navegador predeterminado con un solo clic. Pensado originalmente para el acceso
rápido a **DocDigital** mediante **ClaveÚnica**, pero sirve como lanzador genérico
de cualquier dirección web.

## Características

- Botón en el panel con icono, etiqueta y *tooltip* personalizables.
- URL totalmente configurable desde los ajustes del applet (sin tocar el código).
- Abre el enlace en el navegador predeterminado del sistema.
- Permite varias instancias (varios botones con distintas URLs).

## Instalación manual

```bash
# Clona el repositorio
git clone https://github.com/USUARIO/docdigital-claveunica-applet.git

# Copia la carpeta del applet a tu directorio de applets
cp -r docdigital-claveunica-applet/docdigital@ditur ~/.local/share/cinnamon/applets/
```

Luego:

1. Clic derecho en el panel → **Añadir applets al panel**.
2. Busca **"Lanzador de URL (DocDigital / ClaveÚnica)"**.
3. Selecciónalo y pulsa **+** para añadirlo al panel.

## Configuración

Clic derecho sobre el applet → **Configurar**. Puedes ajustar:

| Opción    | Descripción                                                        |
|-----------|--------------------------------------------------------------------|
| `url`     | Dirección que se abre al hacer clic.                               |
| `label`   | Texto visible en el panel.                                         |
| `tooltip` | Mensaje al pasar el cursor por encima.                             |
| `icon`    | Nombre del icono simbólico (`dialog-password`, `web-browser`, …).  |

## Nota sobre ClaveÚnica

El flujo de inicio de sesión de ClaveÚnica genera un parámetro `state` temporal en
la URL que **caduca**. Por eso, la URL por defecto apunta al portal base
(`https://doc.digital.gob.cl`), que redirige a ClaveÚnica generando un `state`
nuevo en cada acceso. **No se recomienda** guardar en el repositorio una URL con un
`state` fijo; configúrala localmente desde los ajustes del applet si lo necesitas.

## Licencia

MIT. Consulta el archivo [LICENSE](LICENSE).
