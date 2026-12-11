import {
  addTrainee,
  updateTrainee,
  deleteTrainee,
  getTrainee,
  getAllTrainees,
  searchTrainees,
} from './traineeCommands.js';

import {
  addCourse,
  updateCourse,
  deleteCourse,
  joinCourse,
  leaveCourse,
  getCourse,
  getAllCourses,
} from './courseCommands.js';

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
        addTrainee(parts[2], parts[3]);
        break;

      case 'UPDATE':
        if (parts.length !== 5) {
          printError('Must provide ID, first name and last name');
          return;
        }
        updateTrainee(parts[2], parts[3], parts[4]);
        break;

      case 'DELETE':
        deleteTrainee(parts[2]);
        break;

      case 'GET':
        getTrainee(parts[2]);
        break;

      case 'GETALL':
        getAllTrainees();
        break;

      case 'SEARCH':
        if (parts.length < 3) {
          printError('Must provide a query');
          return;
        }
        searchTrainees(parts.slice(2).join(' '));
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
        addCourse(parts.slice(2, -1).join(' '), parts.at(-1));
        break;

      case 'UPDATE':
        if (parts.length < 5) {
          printError('Must provide ID, name and start date.');
          return;
        }
        updateCourse(parts[2], parts.slice(3, -1).join(' '), parts.at(-1));
        break;

      case 'DELETE':
        deleteCourse(parts[2]);
        break;

      case 'JOIN':
        if (parts.length !== 4) {
          printError('Must provide course ID and trainee ID');
          return;
        }
        joinCourse(parts[2], parts[3]);
        break;

      case 'LEAVE':
        if (parts.length !== 4) {
          printError('Must provide course ID and trainee ID');
          return;
        }
        leaveCourse(parts[2], parts[3]);
        break;

      case 'GET':
        getCourse(parts[2]);
        break;

      case 'GETALL':
        getAllCourses();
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
