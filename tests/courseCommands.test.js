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

// Reset mocks before every test
beforeEach(() => {
  vi.clearAllMocks();
});

// Test 1: Create a new course
test('creates a new course', () => {
  // Arrange
  const courses = [];

  loadCourseData.mockReturnValue(courses);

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

// Test 7: Reject an invalid date
test('does not create a course with an invalid date', () => {
  // Arrange
  const courses = [];

  loadCourseData.mockReturnValue(courses);

  // Act
  handleCourseCommand('ADD', ['JavaScript', '2027-02-30']);

  // Assert
  expect(saveCourseData).not.toHaveBeenCalled();
});

// Test 8: Reject a trainee joining the same course twice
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
