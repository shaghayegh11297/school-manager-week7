import { loadCourseData, loadTraineeData, saveCourseData } from './storage.js';

import {
  printError,
  notFoundMessage,
  findById,
  generateUniqueId,
  isValidDate,
} from './helpers.js';

// Maximum number of participants in one course
const MAX_PARTICIPANTS = 20;

// Maximum number of courses for one trainee
const MAX_COURSES_PER_TRAINEE = 5;

// Find a course by ID
function getCourse(courses, idText) {
  const course = findById(courses, idText);

  if (!course) {
    printError(notFoundMessage('Course', idText));
    return undefined;
  }

  return course;
}

// Find a trainee by ID
function getTrainee(trainees, idText) {
  const trainee = findById(trainees, idText);

  if (!trainee) {
    printError(notFoundMessage('Trainee', idText));
    return undefined;
  }

  return trainee;
}

// COURSE ADD
function addCourse(args) {
  const [name, startDate] = args;

  if (!name || !startDate) {
    printError('Must provide course name and start date');
    return;
  }

  if (!isValidDate(startDate)) {
    printError('Invalid start date. Must be in yyyy-MM-dd format');
    return;
  }

  const courses = loadCourseData();

  const id = generateUniqueId(courses);

  const course = {
    id,
    name,
    startDate,
    participants: [],
  };

  courses.push(course);

  saveCourseData(courses);

  console.log(`CREATED: ${id} ${name} ${startDate}`);
}

// COURSE UPDATE
function updateCourse(args) {
  const [idText, name, startDate] = args;

  if (!idText || !name || !startDate) {
    printError('Must provide ID, name and start date.');
    return;
  }

  const courses = loadCourseData();

  const course = getCourse(courses, idText);

  if (!course) {
    return;
  }

  if (!isValidDate(startDate)) {
    printError('Invalid start date. Must be in yyyy-MM-dd format');
    return;
  }

  course.name = name;
  course.startDate = startDate;

  saveCourseData(courses);

  console.log(`UPDATED: ${course.id} ${course.name} ${course.startDate}`);
}

// COURSE DELETE
function deleteCourse(args) {
  const [idText] = args;

  if (!idText) {
    printError('Must provide course ID');
    return;
  }

  const courses = loadCourseData();

  const course = getCourse(courses, idText);

  if (!course) {
    return;
  }

  const updatedCourses = courses.filter((item) => item.id !== course.id);

  saveCourseData(updatedCourses);

  console.log(`DELETED: ${course.id} ${course.name}`);
}

// COURSE JOIN
function joinCourse(args) {
  const [courseIdText, traineeIdText] = args;

  if (!courseIdText || !traineeIdText) {
    printError('Must provide course ID and trainee ID');
    return;
  }

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = getCourse(courses, courseIdText);

  if (!course) {
    return;
  }

  const trainee = getTrainee(trainees, traineeIdText);

  if (!trainee) {
    return;
  }

  // Check if the trainee already joined this course
  if (course.participants.includes(trainee.id)) {
    printError('The Trainee has already joined this course');
    return;
  }

  // Check course capacity
  if (course.participants.length >= MAX_PARTICIPANTS) {
    printError('The course is full.');
    return;
  }

  // Find all courses the trainee has joined
  const enrolledCourses = courses.filter((item) =>
    item.participants.includes(trainee.id)
  );

  // Check maximum course enrolments
  if (enrolledCourses.length >= MAX_COURSES_PER_TRAINEE) {
    printError('A trainee is not allowed to join more than 5 courses.');
    return;
  }

  course.participants.push(trainee.id);

  saveCourseData(courses);

  console.log(`${trainee.firstName} ${trainee.lastName} Joined ${course.name}`);
}

// COURSE LEAVE
function leaveCourse(args) {
  const [courseIdText, traineeIdText] = args;

  if (!courseIdText || !traineeIdText) {
    printError('Must provide course ID and trainee ID');
    return;
  }

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = getCourse(courses, courseIdText);

  if (!course) {
    return;
  }

  const trainee = getTrainee(trainees, traineeIdText);

  if (!trainee) {
    return;
  }

  // Check if the trainee joined this course
  if (!course.participants.includes(trainee.id)) {
    printError('The Trainee did not join the course');
    return;
  }

  // Remove trainee ID from participants
  course.participants = course.participants.filter(
    (participantId) => participantId !== trainee.id
  );

  saveCourseData(courses);

  console.log(`${trainee.firstName} ${trainee.lastName} Left ${course.name}`);
}

// COURSE GET
function getOneCourse(args) {
  const [idText] = args;

  if (!idText) {
    printError('Must provide course ID');
    return;
  }

  const courses = loadCourseData();
  const trainees = loadTraineeData();

  const course = getCourse(courses, idText);

  if (!course) {
    return;
  }

  console.log(`${course.id} ${course.name} ${course.startDate}`);

  console.log(`Participants (${course.participants.length}):`);

  for (const traineeId of course.participants) {
    const trainee = findById(trainees, String(traineeId));

    if (trainee) {
      console.log(`- ${trainee.id} ${trainee.firstName} ${trainee.lastName}`);
    }
  }
}

// COURSE GETALL
function getAllCourses() {
  const courses = loadCourseData();

  // Sort courses by start date
  const sortedCourses = [...courses].sort((a, b) =>
    a.startDate.localeCompare(b.startDate)
  );

  console.log('Courses:');

  for (const course of sortedCourses) {
    const fullLabel =
      course.participants.length >= MAX_PARTICIPANTS ? ' FULL' : '';

    console.log(
      `${course.id} ${course.name} ${course.startDate} ${course.participants.length}${fullLabel}`
    );
  }

  console.log('');
  console.log(`Total: ${courses.length}`);
}

// Main course command handler
export function handleCourseCommand(subcommand, args = []) {
  switch (subcommand) {
    case 'ADD':
      addCourse(args);
      break;

    case 'UPDATE':
      updateCourse(args);
      break;

    case 'DELETE':
      deleteCourse(args);
      break;

    case 'JOIN':
      joinCourse(args);
      break;

    case 'LEAVE':
      leaveCourse(args);
      break;

    case 'GET':
      getOneCourse(args);
      break;

    case 'GETALL':
      getAllCourses();
      break;

    default:
      printError('Invalid course command');
  }
}
