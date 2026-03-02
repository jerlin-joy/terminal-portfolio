import { Command, CommandContext } from '../core/Command';

export class SudoCommand implements Command {
    name = 'sudo';
    description = 'Execute a command with superuser privileges';

    execute(args: string[], context: CommandContext): void {
        const command = args.join(' ').toLowerCase();

        if (command === 'hire jerlin') {
            context.writeColored(
                'ACCESS GRANTED: Root privileges acquired.',
                '\x1b[1;38;2;100;200;150m'
            );
            context.writeLine('');
            context.writeLine('Initiating onboarding sequence...');
            context.writeLine('Send offer to: jerlin-joy@outlook.com');
            context.writeLine(
                'Or connect at: https://linkedin.com/in/jerlin-joy'
            );
            context.writeLine('');
            context.writeLine('Thank you for your interest! 🚀');
        } else {
            context.writeColored(
                `jerlin is not in the sudoers file. This incident will be reported.`,
                '\x1b[38;2;200;100;100m'
            );
        }
    }
}
