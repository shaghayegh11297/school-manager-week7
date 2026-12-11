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

function updateTrainee(args) {
  if (args.length !== 3) {
    printError('Must provide ID, first and last name');
    return;
  }
  const trainees = loadTraineeData();
  const id = Number(args[0]);
  const trainee = trainees.find((trainee) => trainee.id === id);
  if (!trainee) {
    printError('Trainee not found');
    return;
  }
  trainee.firstName = args[1];
  trainee.lastName = args[2];
  saveTraineeData(trainees);
  console.log(`UPDATED: ${id} ${trainee.firstName} ${trainee.lastName}`);
}

function deleteTrainee(args) {
  if (args.length !== 1) {
    printError('Must provide ID');
    return;
  }

  const trainees = loadTraineeData();
  const id = Number(args[0]);

  const trainee = trainees.find((trainee) => trainee.id === id);

  if (!trainee) {
    printError('Trainee not found');
    return;
  }

  const updatedTrainees = trainees.filter((trainee) => trainee.id !== id);

  saveTraineeData(updatedTrainees);

  console.log(`DELETED: ${id}`);
}
function fetchTrainee(args) {
  if (args.length !== 1) {
    printError('Must provide ID');
    return;
  }

  const trainees = loadTraineeData();
  const id = Number(args[0]);

  const trainee = trainees.find((trainee) => trainee.id === id);

  if (!trainee) {
    printError('Trainee not found');
    return;
  }

  console.log(trainee);
}

function fetchAllTrainees() {
  const trainees = loadTraineeData();

  console.log(trainees);
}

export function handleTraineeCommand(subcommand, args) {
  if (subcommand === 'ADD') {
    addTrainee(args);
  } else if (subcommand === 'UPDATE') {
    updateTrainee(args);
  } else if (subcommand === 'DELETE') {
    deleteTrainee(args);
  } else if (subcommand === 'FETCH') {
    fetchTrainee(args);
  } else if (subcommand === 'FETCHALL') {
    fetchAllTrainees();
  }
}
