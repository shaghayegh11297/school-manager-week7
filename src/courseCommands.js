import { saveCourseData, loadCourseData, loadTraineeData } from './storage.js';

import {
  printError,
  generateUniqueId,
  isDigits,
  isValidDate,
} from './helpers.js';

function addCourse(args) {
  if (args.length !== 2) {
    printError('Must provide course name and start date');
    return;
  }

  const [name, startDate] = args;

  if (!isValidDate(startDate)) {
    printError('Invalid date. Use YYYY-MM-DD');
    return;
  }

  const courses = loadCourseData();
  const id = generateUniqueId(courses);

  const newCourse = {
    id,
    name,
    startDate,
    participants: [],
  };

  courses.push(newCourse);
  saveCourseData(courses);

  console.log(`CREATED: ${id} ${name} ${startDate}`);
}

function updateCourse(args) {
  if (args.length !== 3 || !isDigits(args[0])) {
    printError('Must provide valid ID, course name and start date');
    return;
  }

  const id = Number(args[0]);
  const [, name, startDate] = args;

  if (!isValidDate(startDate)) {
    printError('Invalid date. Use YYYY-MM-DD');
    return;
  }

  const courses = loadCourseData();
  const course = courses.find((course) => course.id === id);

  if (!course) {
    printError('Course not found');
    return;
  }

  course.name = name;
  course.startDate = startDate;

  saveCourseData(courses);

  console.log(`UPDATED: ${id} ${name} ${startDate}`);
}

function deleteCourse(args) {
  if (args.length !== 1 || !isDigits(args[0])) {
    printError('Must provide a valid ID');
    return;
  }

  const id = Number(args[0]);
  const courses = loadCourseData();

  const course = courses.find((course) => course.id === id);

  if (!course) {
    printError('Course not found');
    return;
  }

  const updatedCourses = courses.filter((course) => course.id !== id);

  saveCourseData(updatedCourses);

  console.log(`DELETED: ${id} ${course.name}`);
}

function joinCourse(args) {
  if (args.length !== 2 || !isDigits(args[0]) || !isDigits(args[1])) {
    printError('Must provide valid course ID and trainee ID');
    return;
  }

  const courseId = Number(args[0]);
  const traineeId = Number(args[1]);

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = courses.find((course) => course.id === courseId);

  const trainee = trainees.find((trainee) => trainee.id === traineeId);

  if (!course) {
    printError('Course not found');
    return;
  }

  if (!trainee) {
    printError('Trainee not found');
    return;
  }

  if (course.participants.includes(traineeId)) {
    printError('Trainee is already enrolled in this course');
    return;
  }

  if (course.participants.length >= 20) {
    printError('Course is full. Maximum 20 participants');
    return;
  }

  const traineeCourses = courses.filter((course) =>
    course.participants.includes(traineeId)
  );

  if (traineeCourses.length >= 5) {
    printError('Trainee cannot join more than 5 courses');
    return;
  }

  course.participants.push(traineeId);

  saveCourseData(courses);

  console.log(
    `JOINED: ${trainee.firstName} ${trainee.lastName} -> ${course.name}`
  );
}

function leaveCourse(args) {
  if (args.length !== 2 || !isDigits(args[0]) || !isDigits(args[1])) {
    printError('Must provide valid course ID and trainee ID');
    return;
  }

  const courseId = Number(args[0]);
  const traineeId = Number(args[1]);

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = courses.find((course) => course.id === courseId);

  const trainee = trainees.find((trainee) => trainee.id === traineeId);

  if (!course) {
    printError('Course not found');
    return;
  }

  if (!trainee) {
    printError('Trainee not found');
    return;
  }

  if (!course.participants.includes(traineeId)) {
    printError('Trainee is not enrolled in this course');
    return;
  }

  course.participants = course.participants.filter((id) => id !== traineeId);

  saveCourseData(courses);

  console.log(
    `LEFT: ${trainee.firstName} ${trainee.lastName} -> ${course.name}`
  );
}

function getCourse(args) {
  if (args.length !== 1 || !isDigits(args[0])) {
    printError('Must provide a valid course ID');
    return;
  }

  const id = Number(args[0]);

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = courses.find((course) => course.id === id);

  if (!course) {
    printError('Course not found');
    return;
  }

  console.log(`${course.id} ${course.name} ${course.startDate}`);
  console.log('Participants:');

  if (course.participants.length === 0) {
    console.log('None');
    return;
  }

  for (const participantId of course.participants) {
    const trainee = trainees.find((trainee) => trainee.id === participantId);

    if (trainee) {
      console.log(`${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
    }
  }

  console.log(`Total participants: ${course.participants.length}`);
}

function getAllCourses(args) {
  if (args.length !== 0) {
    printError('GETALL does not need arguments');
    return;
  }

  const courses = loadCourseData();

  courses.sort((a, b) => {
    const dateOrder = a.startDate.localeCompare(b.startDate);

    if (dateOrder !== 0) {
      return dateOrder;
    }

    return a.participants.length - b.participants.length;
  });

  console.log('Courses:');

  for (const course of courses) {
    const participantCount = course.participants.length;
    const status = participantCount >= 20 ? ' FULL' : '';

    console.log(
      `${course.id} ${course.name} ${course.startDate} - ` +
        `${participantCount}/20 participants${status}`
    );
  }

  console.log(`\nTotal: ${courses.length}`);
}

export function handleCourseCommand(subcommand, args) {
  if (subcommand === 'ADD') {
    addCourse(args);
  } else if (subcommand === 'UPDATE') {
    updateCourse(args);
  } else if (subcommand === 'DELETE') {
    deleteCourse(args);
  } else if (subcommand === 'JOIN') {
    joinCourse(args);
  } else if (subcommand === 'LEAVE') {
    leaveCourse(args);
  } else if (subcommand === 'GET') {
    getCourse(args);
  } else if (subcommand === 'GETALL') {
    getAllCourses(args);
  } else {
    printError('Unknown course command');
  }
}
