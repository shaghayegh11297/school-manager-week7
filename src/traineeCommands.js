import {
  saveTraineeData,
  loadTraineeData,
  loadCourseData,
  saveCourseData,
} from './storage.js';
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

  const trainee = trainees.find((t) => t.id === id);

  if (!trainee) {
    printError(`Trainee with ID ${id} does not exist`);
    return;
  }

  const courses = loadCourseData();

  for (const course of courses) {
    course.participants = course.participants.filter(
      (participantId) => participantId !== id
    );
  }

  saveCourseData(courses);

  const updatedTrainees = trainees.filter((t) => t.id !== id);

  saveTraineeData(updatedTrainees);

  console.log(`DELETED: ${id} ${trainee.firstName} ${trainee.lastName}`);
}
function fetchTrainee(args) {
  if (args.length !== 1) {
    printError('Must provide ID');
    return;
  }

  const trainees = loadTraineeData();
  const id = Number(args[0]);

  const trainee = trainees.find((t) => t.id === id);

  if (!trainee) {
    printError(`Trainee with ID ${id} does not exist`);
    return;
  }

  const courses = loadCourseData();

  const courseNames = courses
    .filter((course) => course.participants.includes(id))
    .map((course) => course.name);

  console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);

  console.log(
    `Courses: ${courseNames.length > 0 ? courseNames.join(', ') : 'None'}`
  );
}

function fetchAllTrainees() {
  const trainees = loadTraineeData();

  trainees.sort((a, b) => a.lastName.localeCompare(b.lastName));

  console.log('Trainees:');

  for (const trainee of trainees) {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  }

  console.log(`\nTotal: ${trainees.length}`);
}
function searchTrainees(args) {
  if (args.length === 0) {
    printError('Must provide a query');
    return;
  }

  const trainees = loadTraineeData();
  const query = args.join(' ').toLowerCase();
  const results = trainees.filter((trainee) => {
    const fullName = `${trainee.firstName} ${trainee.lastName}`;
    return fullName.toLowerCase().includes(query);
  });
  if (results.length === 0) {
    console.log('No trainees found');
    return;
  }

  for (const trainee of results) {
    console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
  }

  console.log(`\nTotal: ${results.length}`);
}

export function handleTraineeCommand(subcommand, args) {
  if (subcommand === 'ADD') {
    addTrainee(args);
  } else if (subcommand === 'UPDATE') {
    updateTrainee(args);
  } else if (subcommand === 'DELETE') {
    deleteTrainee(args);
  } else if (subcommand === 'GET') {
    fetchTrainee(args);
  } else if (subcommand === 'GETALL') {
    fetchAllTrainees();
  } else if (subcommand === 'SEARCH') {
    searchTrainees(args);
  }
}
