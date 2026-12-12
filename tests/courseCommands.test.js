import { test, expect, vi, beforeEach } from 'vitest';

import { handleCourseCommand } from '../src/courseCommands.js';

import {
  loadCourseData,
  loadTraineeData,
  saveCourseData,
} from '../src/storage.js';

// Mock storage functions
vi.mock('../src/storage.js', () => ({
  loadCourseData: vi.fn(),
  loadTraineeData: vi.fn(),
  saveCourseData: vi.fn(),
}));

// Reset mocks before each test
beforeEach(() => {
  vi.clearAllMocks();
});

// Test 1: Create a new course
test('creates a new course', () => {
  // Arrange
  loadCourseData.mockReturnValue([]);

  // Act
  handleCourseCommand('ADD', ['JavaScript', '2027-01-15']);

  // Assert
  expect(saveCourseData).toHaveBeenCalledTimes(1);

  const savedCourses = saveCourseData.mock.calls[0][0];

  expect(savedCourses).toHaveLength(1);
  expect(savedCourses[0].name).toBe('JavaScript');
  expect(savedCourses[0].startDate).toBe('2027-01-15');
  expect(savedCourses[0].participants).toEqual([]);
  expect(savedCourses[0].id).toBeGreaterThanOrEqual(0);
  expect(savedCourses[0].id).toBeLessThan(100000);
});

// Test 2: Update an existing course
test('updates an existing course', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [],
    },
  ];

  loadCourseData.mockReturnValue(courses);

  // Act
  handleCourseCommand('UPDATE', ['12345', 'NodeJS', '2027-02-20']);

  // Assert
  expect(courses[0].name).toBe('NodeJS');
  expect(courses[0].startDate).toBe('2027-02-20');
  expect(saveCourseData).toHaveBeenCalledWith(courses);
});

// Test 3: Delete an existing course
test('deletes an existing course', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [],
    },
  ];

  loadCourseData.mockReturnValue(courses);

  // Act
  handleCourseCommand('DELETE', ['12345']);

  // Assert
  expect(saveCourseData).toHaveBeenCalledTimes(1);
  expect(saveCourseData).toHaveBeenCalledWith([]);
});

// Test 4: Join a course
test('allows a trainee to join a course', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [],
    },
  ];

  const trainees = [
    {
      id: 54321,
      firstName: 'John',
      lastName: 'Doe',
    },
  ];

  loadCourseData.mockReturnValue(courses);
  loadTraineeData.mockReturnValue(trainees);

  // Act
  handleCourseCommand('JOIN', ['12345', '54321']);

  // Assert
  expect(courses[0].participants).toContain(54321);
  expect(saveCourseData).toHaveBeenCalledWith(courses);
});

// Test 5: Leave a course
test('allows a trainee to leave a course', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [54321],
    },
  ];

  const trainees = [
    {
      id: 54321,
      firstName: 'John',
      lastName: 'Doe',
    },
  ];

  loadCourseData.mockReturnValue(courses);
  loadTraineeData.mockReturnValue(trainees);

  // Act
  handleCourseCommand('LEAVE', ['12345', '54321']);

  // Assert
  expect(courses[0].participants).not.toContain(54321);
  expect(saveCourseData).toHaveBeenCalledWith(courses);
});

// Test 6: Get a single course
test('gets a course by ID', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [],
    },
  ];

  loadCourseData.mockReturnValue(courses);
  loadTraineeData.mockReturnValue([]);

  const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  // Act
  handleCourseCommand('GET', ['12345']);

  // Assert
  expect(consoleSpy).toHaveBeenCalledWith('12345 JavaScript 2027-01-15');

  consoleSpy.mockRestore();
});

// Test 7: Get all courses
test('gets all courses sorted by start date', () => {
  // Arrange
  const courses = [
    {
      id: 1,
      name: 'React',
      startDate: '2027-03-15',
      participants: [],
    },
    {
      id: 2,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [],
    },
  ];

  loadCourseData.mockReturnValue(courses);

  const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

  // Act
  handleCourseCommand('GETALL');

  // Assert
  const output = consoleSpy.mock.calls.map((call) => call[0]);

  const javascriptIndex = output.findIndex((line) =>
    line.includes('JavaScript')
  );

  const reactIndex = output.findIndex((line) => line.includes('React'));

  expect(javascriptIndex).toBeLessThan(reactIndex);
  expect(output).toContain('Total: 2');

  consoleSpy.mockRestore();
});

// Test 8: Reject an invalid date
test('does not create a course with an invalid date', () => {
  // Arrange
  loadCourseData.mockReturnValue([]);

  // Act
  handleCourseCommand('ADD', ['JavaScript', '2027-02-30']);

  // Assert
  expect(saveCourseData).not.toHaveBeenCalled();
});

// Test 9: Reject duplicate course enrolment
test('does not allow a trainee to join the same course twice', () => {
  // Arrange
  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants: [54321],
    },
  ];

  const trainees = [
    {
      id: 54321,
      firstName: 'John',
      lastName: 'Doe',
    },
  ];

  loadCourseData.mockReturnValue(courses);
  loadTraineeData.mockReturnValue(trainees);

  // Act
  handleCourseCommand('JOIN', ['12345', '54321']);

  // Assert
  expect(courses[0].participants).toEqual([54321]);
  expect(saveCourseData).not.toHaveBeenCalled();
});

// Test 10: Reject a trainee joining a full course
test('does not allow a trainee to join a full course', () => {
  // Arrange
  const participants = Array.from({ length: 20 }, (_, index) => index + 100);

  const courses = [
    {
      id: 12345,
      name: 'JavaScript',
      startDate: '2027-01-15',
      participants,
    },
  ];

  const trainees = [
    {
      id: 54321,
      firstName: 'John',
      lastName: 'Doe',
    },
  ];

  loadCourseData.mockReturnValue(courses);
  loadTraineeData.mockReturnValue(trainees);

  // Act
  handleCourseCommand('JOIN', ['12345', '54321']);

  // Assert
  expect(courses[0].participants).toHaveLength(20);
  expect(courses[0].participants).not.toContain(54321);
  expect(saveCourseData).not.toHaveBeenCalled();
});
