import { Terminal } from '@xterm/xterm';
import { CommandRegistry } from './CommandRegistry';
import { CommandContext } from './Command';

const PROMPT =
    '\x1b[38;2;130;170;255mjerlin\x1b[0m@\x1b[38;2;100;200;150minfra\x1b[0m:\x1b[38;2;180;180;180m~\x1b[0m$ ';

export class Shell {
    private terminal: Terminal;
    private currentLine: string = '';
    private cursorPos: number = 0;
    private history: string[] = [];
    private historyIndex: number = -1;
    private tempLine: string = '';
    private activeInterval: ReturnType<typeof setInterval> | null = null;
    private context: CommandContext;

    constructor(terminal: Terminal) {
        this.terminal = terminal;
        this.context = this.createContext();
    }

    private createContext(): CommandContext {
        const term = this.terminal;
        return {
            terminal: term,
            writeLine: (text: string) => {
                term.writeln(text);
            },
            writeLines: (lines: string[]) => {
                lines.forEach((line) => term.writeln(line));
            },
            writeColored: (text: string, color: string) => {
                term.writeln(`${color}${text}\x1b[0m`);
            },
            writeSection: (title: string, lines: string[]) => {
                term.writeln('');
                term.writeln(`\x1b[1;38;2;130;170;255m  ── ${title} ──\x1b[0m`);
                term.writeln('');
                lines.forEach((line) => term.writeln(line));
            },
            clear: () => {
                term.clear();
            },
            prompt: () => {
                this.writePrompt();
            }
        };
    }

    writePrompt(): void {
        this.terminal.write(PROMPT);
    }

    handleInput(data: string): void {
        // If a simulate interval is active, any key stops it
        if (this.activeInterval) {
            clearInterval(this.activeInterval);
            this.activeInterval = null;
            this.terminal.writeln('');
            this.terminal.writeln(
                '\x1b[38;2;100;200;150m  [Simulation stopped]\x1b[0m'
            );
            this.terminal.writeln('');
            this.writePrompt();
            return;
        }

        for (let i = 0; i < data.length; i++) {
            const char = data[i];
            const code = char.charCodeAt(0);

            // Handle escape sequences (arrow keys, etc.)
            if (char === '\x1b' && i + 2 < data.length && data[i + 1] === '[') {
                const seq = data[i + 2];
                if (seq === 'A') {
                    // Arrow Up
                    this.handleHistoryUp();
                } else if (seq === 'B') {
                    // Arrow Down
                    this.handleHistoryDown();
                } else if (seq === 'C') {
                    // Arrow Right
                    if (this.cursorPos < this.currentLine.length) {
                        this.cursorPos++;
                        this.terminal.write('\x1b[C');
                    }
                } else if (seq === 'D') {
                    // Arrow Left
                    if (this.cursorPos > 0) {
                        this.cursorPos--;
                        this.terminal.write('\x1b[D');
                    }
                }
                i += 2;
                continue;
            }

            if (char === '\r' || char === '\n') {
                // Enter
                this.handleEnter();
            } else if (code === 127 || code === 8) {
                // Backspace
                this.handleBackspace();
            } else if (char === '\t') {
                // Tab
                this.handleTab();
            } else if (code === 3) {
                // Ctrl+C
                this.terminal.writeln('^C');
                this.currentLine = '';
                this.cursorPos = 0;
                this.writePrompt();
            } else if (code === 12) {
                // Ctrl+L
                this.context.clear();
                this.writePrompt();
                if (this.currentLine) {
                    this.terminal.write(this.currentLine);
                }
            } else if (code >= 32) {
                // Printable characters
                // Insert character at cursor position
                const before = this.currentLine.slice(0, this.cursorPos);
                const after = this.currentLine.slice(this.cursorPos);
                this.currentLine = before + char + after;
                this.cursorPos++;

                // Rewrite from cursor position
                this.terminal.write(char + after);
                if (after.length > 0) {
                    this.terminal.write(`\x1b[${after.length}D`);
                }
            }
        }
    }

    private handleEnter(): void {
        this.terminal.writeln('');
        const input = this.currentLine.trim();
        this.currentLine = '';
        this.cursorPos = 0;
        this.historyIndex = -1;
        this.tempLine = '';

        if (!input) {
            this.writePrompt();
            return;
        }

        // Add to history (avoid consecutive duplicates)
        if (this.history.length === 0 || this.history[0] !== input) {
            this.history.unshift(input);
            if (this.history.length > 100) {
                this.history.pop();
            }
        }

        this.executeCommand(input);
    }

    private async executeCommand(input: string): Promise<void> {
        const parts = input.split(/\s+/);
        const commandName = parts[0].toLowerCase();
        const args = parts.slice(1);

        const command = CommandRegistry.get(commandName);
        if (!command) {
            this.terminal.writeln(
                `\x1b[38;2;200;100;100m  Command not found: ${commandName}\x1b[0m`
            );
            this.terminal.writeln(
                `\x1b[38;2;140;140;140m  Type 'help' to see available commands.\x1b[0m`
            );
            this.terminal.writeln('');
            this.writePrompt();
            return;
        }

        try {
            const result = command.execute(args, this.context);

            // Handle async commands (like simulate)
            if (result instanceof Promise) {
                await result;
            }

            // Check if simulate set an interval
            if (commandName === 'simulate' && args.length > 0) {
                // Don't write prompt — the simulation handles it
                return;
            }

            this.terminal.writeln('');
            this.writePrompt();
        } catch (err) {
            this.terminal.writeln(
                `\x1b[38;2;200;100;100m  Error executing command: ${err}\x1b[0m`
            );
            this.terminal.writeln('');
            this.writePrompt();
        }
    }

    setActiveInterval(interval: ReturnType<typeof setInterval>): void {
        this.activeInterval = interval;
    }

    private handleBackspace(): void {
        if (this.cursorPos > 0) {
            const before = this.currentLine.slice(0, this.cursorPos - 1);
            const after = this.currentLine.slice(this.cursorPos);
            this.currentLine = before + after;
            this.cursorPos--;

            // Move cursor back, rewrite rest of line, clear trailing char
            this.terminal.write(`\x1b[D${after} \x1b[${after.length + 1}D`);
        }
    }

    private handleTab(): void {
        if (!this.currentLine) return;

        const input = this.currentLine.toLowerCase();
        const names = CommandRegistry.getNames();
        const matches = names.filter((n) => n.startsWith(input));

        if (matches.length === 1) {
            // Clear current line from terminal
            const clearLen = this.currentLine.length;
            this.terminal.write(
                '\x1b[' +
                    clearLen +
                    'D' +
                    ' '.repeat(clearLen) +
                    '\x1b[' +
                    clearLen +
                    'D'
            );
            this.currentLine = matches[0];
            this.cursorPos = this.currentLine.length;
            this.terminal.write(this.currentLine);
        } else if (matches.length > 1) {
            // Show options
            this.terminal.writeln('');
            this.terminal.writeln(
                `\x1b[38;2;140;140;140m  ${matches.join('  ')}\x1b[0m`
            );
            this.writePrompt();
            this.terminal.write(this.currentLine);

            // Find common prefix for partial completion
            const common = this.findCommonPrefix(matches);
            if (common.length > this.currentLine.length) {
                this.currentLine = common;
                this.cursorPos = common.length;
            }
        }
    }

    private findCommonPrefix(strings: string[]): string {
        if (strings.length === 0) return '';
        let prefix = strings[0];
        for (let i = 1; i < strings.length; i++) {
            while (!strings[i].startsWith(prefix)) {
                prefix = prefix.slice(0, -1);
            }
        }
        return prefix;
    }

    private handleHistoryUp(): void {
        if (this.history.length === 0) return;

        if (this.historyIndex === -1) {
            this.tempLine = this.currentLine;
        }

        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.replaceCurrentLine(this.history[this.historyIndex]);
        }
    }

    private handleHistoryDown(): void {
        if (this.historyIndex <= -1) return;

        this.historyIndex--;
        if (this.historyIndex === -1) {
            this.replaceCurrentLine(this.tempLine);
        } else {
            this.replaceCurrentLine(this.history[this.historyIndex]);
        }
    }

    private replaceCurrentLine(newLine: string): void {
        // Clear current line
        if (this.cursorPos > 0) {
            this.terminal.write(`\x1b[${this.cursorPos}D`);
        }
        this.terminal.write(' '.repeat(this.currentLine.length));
        if (this.currentLine.length > 0) {
            this.terminal.write(`\x1b[${this.currentLine.length}D`);
        }

        this.currentLine = newLine;
        this.cursorPos = newLine.length;
        this.terminal.write(newLine);
    }
}
