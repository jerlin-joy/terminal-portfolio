import { Terminal } from '@xterm/xterm';

export interface CommandContext {
    terminal: Terminal;
    writeLine: (text: string) => void;
    writeLines: (lines: string[]) => void;
    writeColored: (text: string, color: string) => void;
    writeSection: (title: string, lines: string[]) => void;
    clear: () => void;
    prompt: () => void;
}

export interface Command {
    name: string;
    description: string;
    usage?: string;
    execute(args: string[], context: CommandContext): Promise<void> | void;
}
