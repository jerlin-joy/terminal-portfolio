import { Command, CommandContext } from '../core/Command';

export class ResumeCommand implements Command {
    name = 'resume';
    description = 'Download resume';

    execute(_args: string[], ctx: CommandContext): void {
        ctx.writeLine('');
        ctx.writeLine(
            '  \x1b[38;2;130;170;255mInitiating resume download...\x1b[0m'
        );

        // Trigger download in browser
        if (typeof window !== 'undefined') {
            const link = document.createElement('a');
            link.href = '/RESUME_JERLIN_V4.pdf';
            link.download = 'RESUME_JERLIN_V4.pdf';
            link.click();
            ctx.writeLine(
                '  \x1b[38;2;100;200;150m✓ Download started: RESUME_JERLIN_V4.pdf\x1b[0m'
            );
        } else {
            ctx.writeLine(
                '  \x1b[38;2;200;150;100mDownload available at: /RESUME_JERLIN_V4.pdf\x1b[0m'
            );
        }

        ctx.writeSection('Experience Overview', [
            '  \x1b[38;2;180;180;180m▸ DBiz.ai\x1b[0m         \x1b[38;2;140;140;140mSenior Software Engineer Oct 2024 – Present\x1b[0m',
            '  \x1b[38;2;180;180;180m▸ Simelabs\x1b[0m        \x1b[38;2;140;140;140mSoftware Engineer       Dec 2022 – Oct 2024\x1b[0m',
            '  \x1b[38;2;180;180;180m▸ Accubits\x1b[0m        \x1b[38;2;140;140;140mJr. Node.js Developer   Feb 2022 – Nov 2022\x1b[0m',
            '  \x1b[38;2;180;180;180m▸ Zpacetech\x1b[0m       \x1b[38;2;140;140;140mFull Stack Developer    Oct 2020 – Feb 2022\x1b[0m'
        ]);

        ctx.writeSection('Education', [
            '  \x1b[38;2;180;180;180mBSc Computer Science\x1b[0m',
            '  \x1b[38;2;140;140;140mLittle Flower Institute of Social Sciences and Health\x1b[0m',
            '  \x1b[38;2;140;140;140m2017 – 2020\x1b[0m'
        ]);
    }
}
