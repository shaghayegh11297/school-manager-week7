import fs from 'node:fs';

const TRAINEE_DATA_FILE_PATH = './data/trainees.json';
const COURSE_DATA_FILE_PATH = './data/courses.json';

function loadJsonFile(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(text);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
}

function saveJsonFile(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function loadTraineeData() {
  return loadJsonFile(TRAINEE_DATA_FILE_PATH);
}

export function saveTraineeData(trainees) {
  saveJsonFile(TRAINEE_DATA_FILE_PATH, trainees);
}

export function loadCourseData() {
  return loadJsonFile(COURSE_DATA_FILE_PATH);
}

export function saveCourseData(courses) {
  saveJsonFile(COURSE_DATA_FILE_PATH, courses);
}
