import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
// import { exportHtml } from './exportHtml.js';

import { printError } from './helpers.js';

export function parseCommand(command) {
  // Split the command into separate parts
  const parts = command.trim().split(/\s+/);

  // Ignore empty commands
  if (!command.trim()) {
    return;
  }

  const category = parts[0];
  const action = parts[1];

  // EXIT COMMANDS
  if (parts.length === 1 && (category === 'QUIT' || category === 'q')) {
    console.log('\nGoodbye! Exiting the application...');
    process.exit(0);
  }

  // TRAINEE COMMANDS
  if (category === 'TRAINEE') {
    handleTraineeCommand(parts);
    return;
  }

  // COURSE COMMANDS
  if (category === 'COURSE') {
    handleCourseCommand(parts);
    return;
  }

  // EXPORT COMMANDS
  if (category === 'EXPORT' && action === 'HTML') {
    if (parts.length !== 3) {
      printError('Must provide a file name');
      return;
    }

    // exportHtml(parts[2]);
    return;
  }

  // UNKNOWN COMMAND
  printError('Unknown command');
}
