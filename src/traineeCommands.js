import { saveTraineeData, loadTraineeData } from './storage.js';
import { printError, generateUniqueId } from './helpers.js';

function addTrainee(args) {
  if (args.length !== 2) {
    printError('Must provide first and last name');
    return;
  }
  const trainees = loadTraineeData();
  const id = generateUniqueId(trainees);
  const newTrainee = {
    id: id,
    firstName: args[0],
    lastName: args[1],
  };
  trainees.push(newTrainee);
  saveTraineeData(trainees);
  console.log(`CREATED: ${id} ${newTrainee.firstName} ${newTrainee.lastName}`);
}

function updateTrainee() {
  // TODO: Implement the logic
}

function deleteTrainee() {
  // TODO: Implement the logic
}

function fetchTrainee() {
  // TODO: Implement the logic
}

function fetchAllTrainees() {
  // TODO: Implement the logic
}

export function handleTraineeCommand(subcommand, args) {
  if (subcommand === 'ADD') {
    addTrainee(args);
  }
}
