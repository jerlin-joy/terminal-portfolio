import { Command, CommandContext } from '../core/Command';

export class ContactCommand implements Command {
    name = 'contact';
    description = 'Professional contact information';

    execute(_args: string[], ctx: CommandContext): void {
        ctx.writeSection('Contact', [
            '  \x1b[38;2;130;170;255mEmail\x1b[0m      \x1b[38;2;180;180;180mjerlin-joy@outlook.com\x1b[0m',
            '  \x1b[38;2;130;170;255mGitHub\x1b[0m     \x1b[38;2;180;180;180mgithub.com/jerlin-joy\x1b[0m',
            '  \x1b[38;2;130;170;255mLinkedIn\x1b[0m   \x1b[38;2;180;180;180mlinkedin.com/in/jerlin-joy\x1b[0m',
            '  \x1b[38;2;130;170;255mLeetCode\x1b[0m   \x1b[38;2;180;180;180mleetcode.com/u/Jerlinjoy46\x1b[0m',
            '  \x1b[38;2;130;170;255mPhone\x1b[0m      \x1b[38;2;180;180;180m+91 8943240593\x1b[0m',
            '  \x1b[38;2;130;170;255mLocation\x1b[0m   \x1b[38;2;180;180;180mKozhikode, Kerala (ap-south-1)\x1b[0m'
        ]);
    }
}
