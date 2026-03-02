import { Command, CommandContext } from '../core/Command';

export class ThemeCommand implements Command {
    name = 'theme';
    description = 'Change the terminal theme (green, amber, white)';
    usage = 'theme <color>';

    execute(args: string[], context: CommandContext): void {
        if (args.length === 0) {
            context.writeLine(
                'Available themes: \x1b[1;38;2;100;200;150mgreen\x1b[0m, \x1b[1;38;2;230;180;80mamber\x1b[0m, \x1b[1;38;2;200;200;200mwhite\x1b[0m'
            );
            context.writeLine(`Usage: ${this.usage}`);
            return;
        }

        const theme = args[0].toLowerCase();

        // This is a bit of a hack since xterm.js has an API for changing themes but we might not have direct
        // access to set options from the command context without modifying the core shell or xterm term instance.
        // However, we have access to context.terminal.options if it exists.

        let newForeground = '';
        switch (theme) {
            case 'green':
                newForeground = '#64c896';
                context.writeColored(
                    'Theme set to GREEN (Matrix style)',
                    '\x1b[1;38;5;120m'
                );
                break;
            case 'amber':
                newForeground = '#ffb000';
                context.writeColored(
                    'Theme set to AMBER (Retro style)',
                    '\x1b[1;38;5;214m'
                );
                break;
            case 'white':
                newForeground = '#c9d1d9';
                context.writeColored(
                    'Theme set to WHITE (Default)',
                    '\x1b[1;38;5;255m'
                );
                break;
            default:
                context.writeColored(
                    `Error: Theme '${theme}' not recognized.`,
                    '\x1b[38;2;200;100;100m'
                );
                return;
        }

        if (context.terminal && context.terminal.options) {
            context.terminal.options.theme = {
                ...context.terminal.options.theme,
                foreground: newForeground
            };
        }
    }
}
