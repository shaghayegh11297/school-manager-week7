import fs from 'node:fs';
import { loadTraineeData, loadCourseData } from './storage.js';

// Convert special characters to HTML-safe text
function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

// Create HTML report
export function exportHtml(fileName) {
  const trainees = loadTraineeData();
  const courses = loadCourseData();

  const traineeRows = trainees
    .map(
      (trainee) => `
        <tr>
          <td>${trainee.id}</td>
          <td>${escapeHtml(trainee.firstName)}</td>
          <td>${escapeHtml(trainee.lastName)}</td>
        </tr>
      `
    )
    .join('');

  const courseRows = courses
    .map((course) => {
      const participants = course.participants
        .map((id) => {
          const trainee = trainees.find((item) => item.id === id);

          return trainee
            ? `${escapeHtml(trainee.firstName)} ${escapeHtml(trainee.lastName)}`
            : 'Unknown trainee';
        })
        .join(', ');

      return `
        <tr>
          <td>${course.id}</td>
          <td>${escapeHtml(course.name)}</td>
          <td>${escapeHtml(course.startDate)}</td>
          <td>${participants || 'No participants'}</td>
        </tr>
      `;
    })
    .join('');

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>School Manager</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 40px 20px;
      font-family: Arial, sans-serif;
      background: #f5f0ff;
      color: #33264a;
    }

    .container {
      max-width: 1000px;
      margin: auto;
    }

    header {
      background: linear-gradient(135deg, #7651b5, #b18ae8);
      color: white;
      padding: 35px;
      border-radius: 18px;
      margin-bottom: 30px;
    }

    header h1 {
      margin: 0 0 10px;
      font-size: 30px;
    }

    .stats {
      display: flex;
      gap: 20px;
      margin-bottom: 30px;
    }

    .card {
      flex: 1;
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 4px 15px #0000000d;
    }

    .card h2 {
      color: #7651b5;
      margin-top: 0;
    }

    .card p {
      font-size: 30px;
      font-weight: bold;
      margin-bottom: 0;
    }

    section {
      background: white;
      padding: 25px;
      border-radius: 15px;
      margin-bottom: 25px;
      box-shadow: 0 4px 15px #0000000d;
      overflow-x: auto;
    }

    section h2 {
      color: #7651b5;
      margin-top: 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    th {
      background: #eee5ff;
      color: #65439c;
    }

    th, td {
      padding: 14px;
      border-bottom: 1px solid #eee8f5;
    }

    tr:hover {
      background: #faf7ff;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px 10px;
      }

      .stats {
        flex-direction: column;
      }

      header {
        padding: 25px;
      }
    }
  </style>
</head>

<body>
  <div class="container">

    <header>
      <h1>School Manager</h1>
      <p>School Management Dashboard</p>
    </header>

    <div class="stats">
      <div class="card">
        <h2>Total Trainees</h2>
        <p>${trainees.length}</p>
      </div>

      <div class="card">
        <h2>Total Courses</h2>
        <p>${courses.length}</p>
      </div>
    </div>

    <section>
      <h2>Trainees</h2>
      <table>
        <tr>
          <th>ID</th>
          <th>First Name</th>
          <th>Last Name</th>
        </tr>
        ${traineeRows}
      </table>
    </section>

    <section>
      <h2>Courses</h2>
      <table>
        <tr>
          <th>ID</th>
          <th>Course Name</th>
          <th>Start Date</th>
          <th>Participants</th>
        </tr>
        ${courseRows}
      </table>
    </section>

  </div>
</body>
</html>
`;

  fs.writeFileSync(fileName, html, 'utf8');

  console.log(`SAVED ${fileName}`);
}
