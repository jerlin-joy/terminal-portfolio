import { Command, CommandContext } from '../core/Command';

export class WhoAmICommand implements Command {
    name = 'whoami';
    description = 'Professional summary';

    execute(_args: string[], ctx: CommandContext): void {
        ctx.writeSection('Identity', [
            '  \x1b[1;38;2;230;230;230mJerlin Joy\x1b[0m',
            '  \x1b[38;2;140;140;140mSoftware Engineer  ·  Kozhikode, Kerala\x1b[0m',
            ''
        ]);

        ctx.writeSection('Summary', [
            '  \x1b[38;2;180;180;180mResults-driven Software Engineer with 5+ years of experience\x1b[0m',
            '  \x1b[38;2;180;180;180mbuilding scalable backend systems and optimizing performance-\x1b[0m',
            '  \x1b[38;2;180;180;180mcritical applications. Specialized in Node.js, TypeScript, and\x1b[0m',
            '  \x1b[38;2;180;180;180mAWS-based architectures.\x1b[0m'
        ]);

        ctx.writeSection('Focus Areas', [
            '  \x1b[38;2;180;180;180m▸\x1b[0m Event-driven systems & microservices architecture',
            '  \x1b[38;2;180;180;180m▸\x1b[0m Scalable backend systems built for production load',
            '  \x1b[38;2;180;180;180m▸\x1b[0m System design & distributed application patterns',
            '  \x1b[38;2;180;180;180m▸\x1b[0m Cloud-native applications on AWS & GCP',
            '  \x1b[38;2;180;180;180m▸\x1b[0m Performance optimization & cost reduction'
        ]);

        ctx.writeSection('Philosophy', [
            '  \x1b[38;2;140;140;140m"I build reliable, production-grade distributed applications.\x1b[0m',
            '  \x1b[38;2;140;140;140m Systems that survive scale, handle failure gracefully,\x1b[0m',
            '  \x1b[38;2;140;140;140m and ship without rewrites."\x1b[0m'
        ]);
    }
}
