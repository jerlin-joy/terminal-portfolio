import { Command, CommandContext } from '../core/Command';
import { ResumeService } from '../api/services/resume.service';

export class ExperienceCommand implements Command {
    name = 'experience';
    description = 'Display work experience';

    async execute(args: string[], context: CommandContext): Promise<void> {
        try {
            const resumeService = new ResumeService();
            const data = resumeService.getProfile();
            const experience = data.experience;

            context.clear();
            context.writeSection('WORK EXPERIENCE', []);

            experience.forEach((job: any) => {
                context.writeColored(
                    `  ${job.role} @ ${job.company}`,
                    '\x1b[1;38;2;130;170;255m'
                );
                context.writeColored(
                    `  ${job.duration}`,
                    '\x1b[38;2;140;140;140m'
                );
                job.responsibilities.forEach((resp: string) => {
                    context.writeLine(
                        `    \x1b[38;2;100;200;150m->\x1b[0m ${resp}`
                    );
                });
                context.writeLine(
                    `    \x1b[38;2;180;180;180mStack: ${job.tech_stack.join(', ')}\x1b[0m`
                );
                context.writeLine('');
            });
        } catch (error) {
            context.writeColored(`Error: ${error}`, '\x1b[38;2;200;100;100m');
        }
    }
}
