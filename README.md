# 🎓 School Management CLI

A command-line application for managing trainees and courses.

This project was developed as part of the HackYourFuture Core Program, Week 7 project.

The application allows users to manage trainee records, create and manage courses, handle course enrolments, and export school information into an HTML report.

## ✨ Features

### 1. Trainee Management

- Add new trainees.
- Update trainee information.
- Delete trainees.
- Retrieve individual trainee details.
- Display all trainees.
- Search trainees by name.
- Display the courses a trainee has joined.

### 2. Course Management

- Create new courses.
- Update existing courses.
- Delete courses.
- Retrieve individual course details.
- Display all courses.
- Enrol trainees in courses.
- Remove trainees from courses.
- Display course participants.

### 3. Business Rules and Validation

- Maximum of 20 participants per course.
- Maximum of 5 courses per trainee.
- Prevent duplicate enrolments.
- Validate course start dates.
- Check whether trainees and courses exist before performing operations.
- Display error messages for invalid commands and inputs.

### 4. HTML Report Export

- Export trainee and course information into an HTML file.
- Display trainee and course totals.
- Show course participants.
- Generate a report that can be opened in a web browser.

## 🛠️ Technologies Used

- JavaScript (ES Modules)
- Node.js
- Vitest
- Prettier
- JSON
- HTML
- Git and GitHub

## 📁 Project Structure

```text
school-manager-week7/
│
├── assets/
│
├── data/
│   ├── trainees.json
│   └── courses.json
│
├── src/
│   ├── index.js
│   ├── command-parser.js
│   ├── traineeCommands.js
│   ├── courseCommands.js
│   ├── storage.js
│   ├── helpers.js
│   └── exportHtml.js
│
├── tests/
│   ├── example.test.js
│   ├── helpers.test.js
│   ├── command-parser.test.js
│   └── courseCommands.test.js
│
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js (version 20 or higher recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/shaghayegh11297/school-manager-week7.git
```

### 2. Navigate to the project folder

```bash
cd school-manager-week7
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm start
```

## 💻 Available Commands

### Trainee Commands

| Command                           | Description             |
| --------------------------------- | ----------------------- |
| `TRAINEE ADD John Doe`            | Add a trainee           |
| `TRAINEE UPDATE 12345 Jane Smith` | Update a trainee        |
| `TRAINEE DELETE 12345`            | Delete a trainee        |
| `TRAINEE GET 12345`               | Get trainee details     |
| `TRAINEE GETALL`                  | Display all trainees    |
| `TRAINEE SEARCH John`             | Search trainees by name |

### Course Commands

| Command                                 | Description         |
| --------------------------------------- | ------------------- |
| `COURSE ADD JavaScript 2027-02-01`      | Create a course     |
| `COURSE UPDATE 87421 NodeJS 2027-03-01` | Update a course     |
| `COURSE DELETE 87421`                   | Delete a course     |
| `COURSE GET 87421`                      | Get course details  |
| `COURSE GETALL`                         | Display all courses |
| `COURSE JOIN 87421 12345`               | Enrol a trainee     |
| `COURSE LEAVE 87421 12345`              | Remove a trainee    |

### HTML Export

```bash
EXPORT HTML report.html
```

This command generates an HTML report containing trainee and course information.

### Exit the Application

```bash
QUIT
```

Or:

```bash
q
```

## 🧪 Testing

The project uses Vitest for automated testing.

Run all tests:

```bash
npm test -- --run
```

The current test suite contains 31 tests across 4 test files.

All 31 tests are currently passing.

## 🏗️ Architecture

The application is divided into several components:

- **index.js:** Application entry point and user input handling.
- **command-parser.js:** Parses commands and directs them to the appropriate handlers.
- **traineeCommands.js:** Handles trainee-related operations.
- **courseCommands.js:** Handles course-related operations and enrolments.
- **storage.js:** Reads and writes trainee and course data.
- **helpers.js:** Contains reusable helper functions.
- **exportHtml.js:** Generates HTML reports.

## 💾 Data Storage

The application uses JSON files to store information:

- `trainees.json` stores trainee records.
- `courses.json` stores course records and participant IDs.

This allows information to persist between application sessions.

## 👥 Team Collaboration

This project was developed collaboratively as part of the HackYourFuture Core Program.

The team used:

- Git for version control.
- GitHub for collaboration.
- Feature branches for development.
- Pull Requests for code review and merging.

## 🎯 Project Goal

The goal of this project was to practise JavaScript, modular programming, file handling, command-line applications, automated testing, and collaborative software development.
