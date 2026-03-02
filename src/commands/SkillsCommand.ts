import { Command, CommandContext } from '../core/Command';
import { ResumeService } from '../api/services/resume.service';

export class SkillsCommand implements Command {
    name = 'skills';
    description = 'List technical skills and expertise';

    async execute(args: string[], context: CommandContext): Promise<void> {
        try {
            const resumeService = new ResumeService();
            const data = resumeService.getProfile();
            const skills = data.skills;

            context.clear();
            context.writeSection('TECHNICAL SKILLS', []);

            this.printCategory(
                context,
                'Languages',
                skills.programming_languages
            );
            this.printCategory(
                context,
                'Frameworks & Libraries',
                skills.frameworks_libraries
            );
            this.printCategory(context, 'Databases', skills.databases);
            this.printCategory(
                context,
                'Tools & Platforms',
                skills.tools_platforms
            );
            this.printCategory(context, 'Concepts', skills.concepts);
        } catch (error) {
            context.writeColored(`Error: ${error}`, '\x1b[38;2;200;100;100m');
        }
    }

    private printCategory(
        context: CommandContext,
        title: string,
        items: string[]
    ) {
        context.writeColored(`  [ ${title} ]`, '\x1b[38;2;130;170;255m');
        context.writeLine(
            `  ${items.join(' \x1b[38;2;100;200;150m•\x1b[0m ')}`
        );
        context.writeLine('');
    }
}
