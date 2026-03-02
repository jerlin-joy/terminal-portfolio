import { Command, CommandContext } from '../core/Command';
import { CommandRegistry } from '../core/CommandRegistry';

export class HelpCommand implements Command {
    name = 'help';
    description = 'List all available commands';

    execute(_args: string[], ctx: CommandContext): void {
        const commands = CommandRegistry.getAll();
        ctx.writeSection('Available Commands', []);

        const maxLen = Math.max(...commands.map((c) => c.name.length));
        commands.forEach((cmd) => {
            const padded = cmd.name.padEnd(maxLen + 2);
            ctx.writeLine(
                `  \x1b[38;2;130;170;255m${padded}\x1b[0m \x1b[38;2;140;140;140m${cmd.description}\x1b[0m`
            );
        });
    }
}
