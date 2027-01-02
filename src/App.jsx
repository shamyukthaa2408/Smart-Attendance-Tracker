import "./App.css";

function App() {
  const subjects = [
    { name: "Mathematics", attended: 18, total: 20 },
    { name: "Data Structures", attended: 16, total: 20 },
    { name: "Database Management", attended: 14, total: 20 },
    { name: "Computer Networks", attended: 17, total: 20 },
  ];

  const totalClasses = subjects.reduce(
    (sum, subject) => sum + subject.total,
    0
  );

  const attendedClasses = subjects.reduce(
    (sum, subject) => sum + subject.attended,
    0
  );

  const missedClasses = totalClasses - attendedClasses;

  const attendancePercentage =
    totalClasses > 0
      ? ((attendedClasses / totalClasses) * 100).toFixed(1)
      : "0.0";

  return (
    <div className="dashboard">
      <header className="navbar">
        <h2>🎓 Smart Attendance Tracker</h2>
        <span>Student Dashboard</span>
      </header>

      <main className="main-content">
        <h1>Attendance Dashboard</h1>
        <p>Monitor your academic attendance in one place.</p>

        <section className="stats">
          <div className="card">
            <h3>Total Subjects</h3>
            <h2>{subjects.length}</h2>
          </div>

          <div className="card">
            <h3>Overall Attendance</h3>
            <h2>{attendancePercentage}%</h2>
          </div>

          <div className="card">
            <h3>Classes Attended</h3>
            <h2>{attendedClasses}</h2>
          </div>

          <div className="card">
            <h3>Classes Missed</h3>
            <h2>{missedClasses}</h2>
          </div>
        </section>

        <h2>Subject-wise Attendance</h2>

        <section className="subjects">
          {subjects.map((subject) => {
            const percentage =
              subject.total > 0
                ? (subject.attended / subject.total) * 100
                : 0;

            return (
              <div className="subject-card" key={subject.name}>
                <h3>{subject.name}</h3>

                <p>
                  {subject.attended} / {subject.total} Classes
                </p>

                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>

                <strong>{percentage.toFixed(1)}%</strong>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}

export default App;