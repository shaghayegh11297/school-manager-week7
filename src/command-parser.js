import { handleTraineeCommand } from './traineeCommands.js';
import { handleCourseCommand } from './courseCommands.js';
import { exportHtml } from './exportHtml.js';

import { printError } from './helpers.js';

export function parseCommand(command) {
  const parts = command.trim().split(/\s+/);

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
    switch (action) {
      case 'ADD':
        if (parts.length !== 4) {
          printError('Must provide first and last name');
          return;
        }
        handleTraineeCommand('ADD', parts.slice(2));
        break;

      case 'UPDATE':
        if (parts.length !== 5) {
          printError('Must provide ID, first name and last name');
          return;
        }
        handleTraineeCommand('UPDATE', parts.slice(2));
        break;

      case 'DELETE':
        handleTraineeCommand('DELETE', parts.slice(2));
        break;

      case 'GET':
        handleTraineeCommand('GET', parts.slice(2));
        break;

      case 'GETALL':
        if (parts.length > 2) {
          printError('Too many arguments');
          return;
        }
        handleTraineeCommand('GETALL', parts.slice(2));
        break;

      case 'SEARCH':
        if (parts.length < 3) {
          printError('Must provide a query');
          return;
        }
        handleTraineeCommand('SEARCH', parts.slice(2));
        break;

      default:
        printError('Unknown trainee command');
    }

    return;
  }

  // COURSE COMMANDS
  if (category === 'COURSE') {
    switch (action) {
      case 'ADD':
        if (parts.length < 4) {
          printError('Must provide course name and start date');
          return;
        }
        if (parts.length > 4) {
          printError('Too many arguments');
          return;
        }
        handleCourseCommand('ADD', parts.slice(2));
        break;

      case 'UPDATE':
        if (parts.length < 5) {
          printError('Must provide ID, name and start date.');
          return;
        }
        if (parts.length > 5) {
          printError('Too many arguments');
          return;
        }
        handleCourseCommand('UPDATE', parts.slice(2));
        break;

      case 'DELETE':
        if (parts.length > 3) {
          printError('Too many arguments');
          return;
        }
        handleCourseCommand('DELETE', parts.slice(2));
        break;

      case 'JOIN':
        if (parts.length !== 4) {
          printError('Must provide course ID and trainee ID');
          return;
        }
        handleCourseCommand('JOIN', parts.slice(2));
        break;

      case 'LEAVE':
        if (parts.length !== 4) {
          printError('Must provide course ID and trainee ID');
          return;
        }
        handleCourseCommand('LEAVE', parts.slice(2));
        break;

      case 'GET':
        if (parts.length > 3) {
          printError('Too many arguments');
          return;
        }
        handleCourseCommand('GET', parts.slice(2));
        break;

      case 'GETALL':
        if (parts.length > 2) {
          printError('Too many arguments');
          return;
        }
        handleCourseCommand('GETALL', parts.slice(2));
        break;

      default:
        printError('Unknown course command');
    }

    return;
  }

  // EXPORT COMMANDS
  if (category === 'EXPORT' && action === 'HTML') {
    if (parts.length !== 3) {
      printError('Must provide a file name');
      return;
    }

    exportHtml(parts[2]);
    return;
  }

  printError('Unknown command');
}
