import { parseCommand } from './command-parser.js';
import chalk from 'chalk';
import PromptSync from 'prompt-sync';
// This is the entry point of your application.
// Ask user for input, parse the command, and call the appropriate function from courseCommands.js or traineeCommands.js based on the command.

const prompt = PromptSync();
console.log(chalk.green('School Management System'));
const input = prompt('> ');
console.log(`You entered: ${input}`);
