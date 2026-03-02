'use client';

import { useEffect, useRef } from 'react';
import { Terminal as XTerm } from '@xterm/xterm';
import { FitAddon } from '@xterm/addon-fit';
import { Shell } from '../core/Shell';
import { registerAllCommands } from '../commands';

const BOOT_LINES = [
    '',
    '\x1b[1;38;2;130;170;255m  ╔══════════════════════════════════════════════╗\x1b[0m',
    '\x1b[1;38;2;130;170;255m  ║\x1b[0m  \x1b[1;38;2;230;230;230mJerlinOS v2.0\x1b[0m                               \x1b[1;38;2;130;170;255m║\x1b[0m',
    '\x1b[1;38;2;130;170;255m  ║\x1b[0m  \x1b[38;2;140;140;140mDistributed System Control Terminal\x1b[0m         \x1b[1;38;2;130;170;255m║\x1b[0m',
    '\x1b[1;38;2;130;170;255m  ╚══════════════════════════════════════════════╝\x1b[0m',
    '',
    '  \x1b[38;2;140;140;140mEnvironment:\x1b[0m  \x1b[38;2;100;200;150mProduction\x1b[0m',
    '  \x1b[38;2;140;140;140mRegion:\x1b[0m       \x1b[38;2;180;180;180map-south-1\x1b[0m',
    '  \x1b[38;2;140;140;140mNode:\x1b[0m         \x1b[38;2;180;180;180minfra-primary-01\x1b[0m',
    '',
    '  \x1b[38;2;140;140;140mInitializing distributed modules...\x1b[0m'
];

const BOOT_SERVICES = [
    ['  \x1b[38;2;100;200;150m✓\x1b[0m Redis cache warmed', 400],
    ['  \x1b[38;2;100;200;150m✓\x1b[0m Kafka cluster connected', 600],
    ['  \x1b[38;2;100;200;150m✓\x1b[0m PostgreSQL pool initialized', 500],
    ['  \x1b[38;2;100;200;150m✓\x1b[0m Service mesh configured', 350],
    ['  \x1b[38;2;100;200;150m✓\x1b[0m Rate limiter active', 300]
] as const;

const THEME = {
    background: '#0d1117',
    foreground: '#c9d1d9',
    cursor: '#58a6ff',
    cursorAccent: '#0d1117',
    selectionBackground: '#264f78',
    selectionForeground: '#c9d1d9',
    black: '#0d1117',
    red: '#c85050',
    green: '#64c896',
    yellow: '#e6b450',
    blue: '#82aaff',
    magenta: '#c792ea',
    cyan: '#89ddff',
    white: '#c9d1d9',
    brightBlack: '#6e7681',
    brightRed: '#f47067',
    brightGreen: '#7ee787',
    brightYellow: '#ffd700',
    brightBlue: '#a5d6ff',
    brightMagenta: '#d2a8ff',
    brightCyan: '#a5f3fc',
    brightWhite: '#f0f6fc'
};

export default function TerminalComponent() {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<XTerm | null>(null);

    useEffect(() => {
        if (!terminalRef.current || xtermRef.current) return;

        const term = new XTerm({
            theme: THEME,
            fontFamily:
                '"Geist Mono", "JetBrains Mono", "Fira Code", "Cascadia Code", monospace',
            fontSize: 14,
            lineHeight: 1.5,
            cursorBlink: true,
            cursorStyle: 'block',
            scrollback: 5000,
            allowProposedApi: true
        });

        xtermRef.current = term;
        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);
        term.open(terminalRef.current);

        // Initial fit
        requestAnimationFrame(() => {
            fitAddon.fit();
        });

        // Resize observer
        const resizeObserver = new ResizeObserver(() => {
            requestAnimationFrame(() => {
                try {
                    fitAddon.fit();
                } catch {
                    // Ignore fit errors during rapid resize
                }
            });
        });
        resizeObserver.observe(terminalRef.current);

        // Register commands
        registerAllCommands();

        // Create shell
        const shell = new Shell(term);

        // Boot sequence
        runBootSequence(term, shell);

        // Wire input
        const disposable = term.onData((data: string) => {
            shell.handleInput(data);
        });

        return () => {
            disposable.dispose();
            resizeObserver.disconnect();
            term.dispose();
            xtermRef.current = null;
        };
    }, []);

    return (
        <div className='terminal-wrapper'>
            <div ref={terminalRef} className='terminal-container' />
        </div>
    );
}

function runBootSequence(term: XTerm, shell: Shell): void {
    // Write initial boot lines immediately
    BOOT_LINES.forEach((line) => term.writeln(line));

    // Animate service connections
    let serviceIndex = 0;
    const totalDelay = 200;

    const writeNextService = () => {
        if (serviceIndex >= BOOT_SERVICES.length) {
            // Boot complete
            setTimeout(() => {
                term.writeln('');
                term.writeln('  \x1b[1;38;2;100;200;150mSystem ready.\x1b[0m');
                term.writeln('');
                term.writeln(
                    '  \x1b[38;2;140;140;140mType \x1b[38;2;130;170;255mhelp\x1b[38;2;140;140;140m to explore.\x1b[0m'
                );
                term.writeln('');
                shell.writePrompt();
            }, 300);
            return;
        }

        const [line, delay] = BOOT_SERVICES[serviceIndex];
        setTimeout(() => {
            term.writeln(line);
            serviceIndex++;
            writeNextService();
        }, delay as number);
    };

    setTimeout(writeNextService, totalDelay);
}
