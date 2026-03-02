import { Command, CommandContext } from '../core/Command';
import { ResumeService } from '../api/services/resume.service';

export class ProjectsCommand implements Command {
    name = 'projects';
    description = 'List all projects';

    async execute(args: string[], context: CommandContext): Promise<void> {
        try {
            const resumeService = new ResumeService();
            const data = resumeService.getProfile();

            context.clear();
            context.writeSection('PROFESSIONAL PROJECTS', []);
            data.projects.forEach((proj: any) => {
                context.writeColored(
                    `  ${proj.name} \x1b[38;2;140;140;140m(${proj.company})\x1b[0m`,
                    '\x1b[1;38;2;130;170;255m'
                );
                context.writeLine(`    ${proj.description}`);
                context.writeLine('');
            });

            context.writeSection('PERSONAL PROJECTS', []);
            data.personal_projects.forEach((proj: any) => {
                context.writeColored(
                    `  ${proj.name}`,
                    '\x1b[1;38;2;100;200;150m'
                );
                context.writeLine(`    ${proj.description}`);
                context.writeLine('');
            });

            context.writeLine('');
            context.writeColored(
                `  Tip: Type 'project <name>' for more details (e.g., 'project PGM-AST')`,
                '\x1b[38;2;140;140;140m'
            );
        } catch (error) {
            context.writeColored(`Error: ${error}`, '\x1b[38;2;200;100;100m');
        }
    }
}
