import { Command } from './Command';

class CommandRegistryImpl {
    private commands: Map<string, Command> = new Map();

    register(command: Command): void {
        this.commands.set(command.name, command);
    }

    get(name: string): Command | undefined {
        return this.commands.get(name);
    }

    getAll(): Command[] {
        return Array.from(this.commands.values());
    }

    getNames(): string[] {
        return Array.from(this.commands.keys());
    }

    has(name: string): boolean {
        return this.commands.has(name);
    }
}

export const CommandRegistry = new CommandRegistryImpl();
