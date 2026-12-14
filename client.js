window.__ModuleLoader__.load({
  id: '@tuxrider/dsh-panel-hotkeys',
  factory() {
    // Commands register through the harness-native shortcut registry
    // (@deepseek-ai/dsh-client-shortcuts): they appear in Settings >
    // Keyboard shortcuts, survive rebinding, and the platform handles
    // AltGr, repeats, regions, and modal arbitration.
    const NS = 'panel-hotkeys';
    const DICTS = {
      en: {
        'command.conversation': 'Open the Conversation panel',
        'command.plugins': 'Open the Plugins panel',
        'command.schedules': 'Open the Schedules panel',
      },
      ru: {
        'command.conversation': 'Открыть панель диалога',
        'command.plugins': 'Открыть панель плагинов',
        'command.schedules': 'Открыть панель запланированных задач',
      },
    };
    // Sidebar toggling is NOT registered here: the layout package already
    // ships `sidebar.left.toggle` (Ctrl+B on desktop, Ctrl+Alt+B on web).
    const COMMANDS = [
      { panel: 'conversation', label: 'command.conversation', code: 'Digit1' },
      { panel: 'plugins', label: 'command.plugins', code: 'Digit2' },
      { panel: 'schedules', label: 'command.schedules', code: 'Digit3' },
    ];
    function defaults(code) {
      return {
        'desktop:macos': { code, modifiers: ['primary', 'alt'] },
        'desktop:windows': { code, modifiers: ['primary', 'alt'] },
        'desktop:linux': { code, modifiers: ['primary', 'alt'] },
        'web:macos': { code, modifiers: ['primary', 'alt'] },
        'web:windows': { code, modifiers: ['primary', 'alt'] },
        // web:linux omitted: the Web adapter rejects Mod+Alt chords there.
      };
    }
    return {
      inject: ['shortcuts', 'layout', 'slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, 'en', DICTS.en), 'panel-hotkeys: en dictionary');
        ctx.effect(() => ctx.locale.register(NS, 'ru', DICTS.ru), 'panel-hotkeys: ru dictionary');
        const t = ctx.locale.bind(NS);
        for (const command of COMMANDS) {
          const isRegistered = () => ctx.slots.entries('main')
            .some(entry => entry.options.key === command.panel);
          ctx.effect(() => ctx.shortcuts.register({
            id: 'main.panel.' + command.panel,
            label: () => t(command.label),
            aliases: [command.panel, 'switch panel', 'panel hotkey'],
            defaults: defaults(command.code),
            regions: ['page', 'editable'],
            modals: ['sidebar'],
            resolve: () => isRegistered()
              ? { status: 'handled', run: () => { ctx.layout.selectPanel(command.panel); } }
              : { status: 'pass' },
          }), 'panel-hotkeys: ' + command.panel);
        }
      },
    };
  },
});
