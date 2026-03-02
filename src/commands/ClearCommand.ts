import { Command, CommandContext } from '../core/Command';

export class ClearCommand implements Command {
    name = 'clear';
    description = 'Clear terminal screen';

    execute(_args: string[], ctx: CommandContext): void {
        ctx.clear();
    }
}
