import { Command, CommandContext } from '../core/Command';
import { ResumeService } from '../api/services/resume.service';

export class ProjectCommand implements Command {
    name = 'project';
    description = 'Display details about a specific project';
    usage = 'project <name>';

    async execute(args: string[], context: CommandContext): Promise<void> {
        if (args.length === 0) {
            context.writeColored(
                'Error: Project name required.',
                '\x1b[38;2;200;100;100m'
            );
            context.writeLine(`Usage: ${this.usage}`);
            return;
        }

        const query = args.join(' ').toLowerCase();

        try {
            const resumeService = new ResumeService();
            const data = resumeService.getProfile();

            const allProjects: Array<{
                name: string;
                company?: string;
                description: string;
                impact?: string;
                tech: string[];
            }> = [...data.projects, ...data.personal_projects];
            const project = allProjects.find((p) =>
                p.name.toLowerCase().includes(query)
            );

            if (!project) {
                context.writeColored(
                    `Error: Project matching '${query}' not found.`,
                    '\x1b[38;2;200;100;100m'
                );
                return;
            }

            context.clear();
            context.writeSection('PROJECT DETAILS', []);
            context.writeColored(
                `  Name: ${project.name}`,
                '\x1b[1;38;2;130;170;255m'
            );
            if (project.company) {
                context.writeLine(`  Company: ${project.company}`);
            }
            context.writeLine('');
            context.writeColored(`  Description:`, '\x1b[38;2;100;200;150m');
            context.writeLine(`  ${project.description}`);
            if (project.impact) {
                context.writeLine('');
                context.writeColored(`  Impact:`, '\x1b[38;2;230;180;80m');
                context.writeLine(`  ${project.impact}`);
            }
            context.writeLine('');
            context.writeColored(`  Tech Stack:`, '\x1b[38;2;140;140;140m');
            context.writeLine(`  ${project.tech.join(', ')}`);
        } catch (error) {
            context.writeColored(`Error: ${error}`, '\x1b[38;2;200;100;100m');
        }
    }
}
