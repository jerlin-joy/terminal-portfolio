import { CommandRegistry } from '../core/CommandRegistry';

import { HelpCommand } from './HelpCommand';
import { WhoAmICommand } from './WhoAmICommand';
import { ClearCommand } from './ClearCommand';
import { AboutCommand } from './AboutCommand';
import { SkillsCommand } from './SkillsCommand';
import { ExperienceCommand } from './ExperienceCommand';
import { ProjectsCommand } from './ProjectsCommand';
import { ProjectCommand } from './ProjectCommand';
import { ResumeCommand } from './ResumeCommand';
import { ContactCommand } from './ContactCommand';
import { ThemeCommand } from './ThemeCommand';
import { SudoCommand } from './SudoCommand';

export function registerAllCommands(): any {
    CommandRegistry.register(new HelpCommand());
    CommandRegistry.register(new WhoAmICommand());
    CommandRegistry.register(new ClearCommand());

    // Jerlin Profile Commands
    CommandRegistry.register(new AboutCommand());
    CommandRegistry.register(new SkillsCommand());
    CommandRegistry.register(new ExperienceCommand());
    CommandRegistry.register(new ProjectsCommand());
    CommandRegistry.register(new ProjectCommand());
    CommandRegistry.register(new ResumeCommand());
    CommandRegistry.register(new ContactCommand());

    // Easter Eggs & Config
    CommandRegistry.register(new ThemeCommand());
    CommandRegistry.register(new SudoCommand());

    // We don't have a specific global command returning instance anymore
    return {
        setShell: (shell: any) => {} // mock simulate return
    };
}
