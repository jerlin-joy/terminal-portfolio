import { Command, CommandContext } from '../core/Command';
import { ResumeService } from '../api/services/resume.service';

export class AboutCommand implements Command {
    name = 'about';
    description = 'Display information about Jerlin Joy';

    async execute(args: string[], context: CommandContext): Promise<void> {
        try {
            const resumeService = new ResumeService();
            const data = resumeService.getProfile();

            context.clear();
            context.writeSection('ABOUT ME', [
                `\x1b[38;2;130;170;255mName:\x1b[0m       ${data.name}`,
                `\x1b[38;2;130;170;255mRole:\x1b[0m       ${data.title}`,
                `\x1b[38;2;130;170;255mLocation:\x1b[0m   ${data.location}`,
                '',
                `\x1b[38;2;100;200;150mSummary:\x1b[0m`,
                ...this.wrapText(data.summary, 80)
            ]);
        } catch (error) {
            context.writeColored(`Error: ${error}`, '\x1b[38;2;200;100;100m');
        }
    }

    private wrapText(text: string, width: number): string[] {
        const words = text.split(' ');
        const lines: string[] = [];
        let currentLine = '  ';

        words.forEach((word) => {
            if (currentLine.length + word.length + 1 <= width) {
                currentLine += (currentLine === '  ' ? '' : ' ') + word;
            } else {
                lines.push(currentLine);
                currentLine = '  ' + word;
            }
        });
        if (currentLine.trim()) lines.push(currentLine);
        return lines;
    }
}
