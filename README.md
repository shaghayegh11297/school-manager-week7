# 🎓 School Management CLI

A command-line application for managing trainees, courses, and course enrolments.

This project was developed as part of the HackYourFuture Core Program, Week 7.

[Official Project Requirements](https://hub.hackyourfuture.nl/core-program-week-7)

## ✨ Features

### Trainee Management

- Add, update, and delete trainees.
- View individual trainees and list all trainees.
- Search trainees by name.
- View the courses a trainee has joined.

### Course Management

- Create, update, and delete courses.
- View individual courses and list all courses.
- Enrol trainees in courses and remove them.
- View course participants.

### Validation and Business Rules

- Maximum of 20 participants per course.
- Maximum of 5 courses per trainee.
- Prevention of duplicate enrolments.
- Unique ID generation.
- Course date validation.
- Input validation and error handling.

### HTML Report

- Export trainee and course information.
- Display trainee and course totals.
- Display course participants in a user-friendly report.

## 🛠️ Technologies Used

| Technology   | Purpose                           |
| ------------ | --------------------------------- |
| JavaScript   | Application logic                 |
| Node.js      | Runtime environment               |
| JSON         | Persistent data storage           |
| Prompt-sync  | Command-line input                |
| Chalk        | Coloured error messages           |
| HTML & CSS   | Report generation and styling     |
| Vitest       | Automated testing                 |
| Prettier     | Code formatting                   |
| Git & GitHub | Version control and collaboration |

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
├── .gitignore
├── .prettierrc
├── .prettierignore
├── package.json
├── package-lock.json
├── final-report.html
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 20 or higher recommended)
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/shaghayegh11297/school-manager-week7.git
```

Navigate to the project directory:

```bash
cd school-manager-week7
```

Install the dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

## 💻 Available Commands

Commands are case-sensitive. Enter the following commands after starting the application.

### Trainee Commands

| Command                           | Description             |
| --------------------------------- | ----------------------- |
| `TRAINEE ADD John Doe`            | Add a trainee           |
| `TRAINEE UPDATE 12345 Jane Smith` | Update a trainee        |
| `TRAINEE DELETE 12345`            | Delete a trainee        |
| `TRAINEE GET 12345`               | View trainee details    |
| `TRAINEE GETALL`                  | List all trainees       |
| `TRAINEE SEARCH John`             | Search trainees by name |

### Course Commands

| Command                                 | Description         |
| --------------------------------------- | ------------------- |
| `COURSE ADD JavaScript 2027-02-01`      | Create a course     |
| `COURSE UPDATE 87421 NodeJS 2027-03-01` | Update a course     |
| `COURSE DELETE 87421`                   | Delete a course     |
| `COURSE GET 87421`                      | View course details |
| `COURSE GETALL`                         | List all courses    |
| `COURSE JOIN 87421 12345`               | Enrol a trainee     |
| `COURSE LEAVE 87421 12345`              | Remove a trainee    |

The IDs above are examples. Use the actual IDs available in the application.

### HTML Export

```text
EXPORT HTML report.html
```

The generated HTML report can be opened in a web browser.

A sample report is available in [final-report.html](./final-report.html).

### Exit the Application

Use one of the following options:

- `QUIT`
- `q`
- Press `Ctrl+C`

## 🏗️ Architecture

The application follows a modular structure, with separate responsibilities for each component.

| File                 | Responsibility                         |
| -------------------- | -------------------------------------- |
| `index.js`           | Application entry point and user input |
| `command-parser.js`  | Command parsing and dispatching        |
| `traineeCommands.js` | Trainee management                     |
| `courseCommands.js`  | Course and enrolment management        |
| `storage.js`         | Reading and writing JSON data          |
| `helpers.js`         | Reusable utility functions             |
| `exportHtml.js`      | HTML report generation                 |

### Application Flow

```text
User Input
    ↓
Command Parser
    ↓
Command Handler
    ↓
Application Logic
    ↓
Data Storage / Console Output
```

## 💾 Data Storage

The application uses local JSON files for persistent data storage.

- `trainees.json` stores trainee records.
- `courses.json` stores course records and participant IDs.

Data is saved to files and remains available after the application is closed and restarted.

## 🧪 Testing

Run the automated tests:

```bash
npm test -- --run
```

### Testing Results

| Test Type             | Result                       |
| --------------------- | ---------------------------- |
| Automated tests       | 31/31 passed                 |
| Manual test scenarios | 61/61 passed after retesting |
| Identified bugs       | 4/4 fixed and retested       |

Code formatting was checked with Prettier, and the original data was restored after manual testing.

## 👥 Contributors

- [Shaghayegh Faryadi](https://github.com/shaghayegh11297)
- [Doaa Salmen](https://github.com/doaasalmeen)

The project was developed collaboratively using feature branches, pull requests, code reviews, and testing.

## 🎯 Learning Objectives

- JavaScript fundamentals and modular programming.
- Arrays, objects, functions, and array methods.
- File handling and persistent data storage.
- Error handling and input validation.
- Debugging and automated testing.
- Collaborative software development using Git and GitHub.

---

Developed as part of the HackYourFuture Core Program — Week 7.
