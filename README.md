# dsh-panel-hotkeys

Keyboard shortcuts for switching the central panels of [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH).

Горячие клавиши переключения центральных панелей DeepSeek Harness (DSH).

## Shortcuts / Сочетания

| Key | Panel / Панель |
|---|---|
| `Ctrl+Alt+1` | Conversation / диалог |
| `Ctrl+Alt+2` | Plugins / плагины |
| `Ctrl+Alt+3` | Schedules / расписания |

The sidebar toggle is already built into DSH (`sidebar.left.toggle`: `Ctrl+B` on desktop, `Ctrl+Alt+B` in the browser), so this plugin does not bind it.

Переключение боковой панели уже встроено в DSH (`Ctrl+B` в приложении, `Ctrl+Alt+B` в браузере) — плагин её не занимает.

Commands are registered through the native DSH shortcut system, so they appear in **Settings → Keyboard shortcuts** and can be rebound to other keys.

Команды регистрируются через родную систему сокращений DSH — их видно в **Настройках → Клавиатурные сокращения** и можно переназначить.

## Install / Установка

Requires DSH ≥ 0.3.0-rc.1 (client plugin).

1. Clone or download this directory.
2. In DSH open **Plugins → Add plugin** and point it to this folder, or run:
   ```
   dsh plugin install <path-to-this-directory>
   ```
   (via the plugin manager UI/API — local directory install).
3. Reload the harness page (F5).

Нужен DSH ≥ 0.3.0-rc.1. Установите локальный каталог через **Плагины → Добавить плагин**, затем перезагрузите страницу (F5).

## Notes / Ограничения

- Pressing a chord for a panel that is not registered in the current profile does nothing.
- `web:linux` is left unbound: the DSH web shortcut adapter rejects `Ctrl+Alt` chords on Linux.
- Switching a panel does not move keyboard focus (native `selectPanel` behavior).

## Layout

- `client.js` — the whole plugin: registers three `ShortcutCommand`s via `ctx.shortcuts.register`, resolves against `layout.selectPanel`.
- `index.js` — empty host half (the bundle is client-only).
- `cordis.patch.yml` — inserts the profile row.
- `locale/*.json` — plugin metadata in English and Russian.

## License

MIT
