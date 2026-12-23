import { useState } from "react";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SummaryCard from "./components/SummaryCard";

function Dashboard() {

  const [completed, setCompleted] = useState(3);

  const total = 6;

  const pending = total - completed;

  const progress = Math.round((completed / total) * 100);

  function completeCourse() {
    setCompleted((previous) => Math.min(previous + 1, total));
  }

  return (
    <div className="dashboard" id="home">

      <Header />

      <Navbar />

      <main>

        <section id="overview">
          <div className="section-heading">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Here is your learning summary.</p>
            </div>
          </div>

          <div className="card-container">

            <SummaryCard
              title="Total Courses"
              value={total}
              description="Courses enrolled"
              color="purple"
            />

            <SummaryCard
              title="Completed Courses"
              value={completed}
              description="Successfully completed"
              color="green"
            />

            <SummaryCard
              title="Pending Courses"
              value={pending}
              description="Courses remaining"
              color="orange"
            />

          </div>
        </section>

        <section className="progress-section" id="progress">

          <div className="progress-heading">
            <div>
              <h2>Learning Progress</h2>
              <p>Track your course completion.</p>
            </div>

            <h2>{progress}%</h2>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p className="progress-text">
            {completed} out of {total} courses completed
          </p>

          <button
            onClick={completeCourse}
            disabled={pending === 0}
          >
            {pending === 0
              ? "All Courses Completed"
              : "Complete a Course"}
          </button>

        </section>

        <section className="course-section" id="courses">
          <h2>My Courses</h2>

          <div className="course-list">
            <div className="course-item">
              <span>01. React Development</span>
              <span className="course-status completed-status">
                Completed
              </span>
            </div>

            <div className="course-item">
              <span>02. JavaScript Basics</span>
              <span className="course-status completed-status">
                Completed
              </span>
            </div>

            <div className="course-item">
              <span>03. Web Development</span>
              <span className="course-status pending-status">
                In Progress
              </span>
            </div>
          </div>
        </section>

      </main>

      <footer>
        <p>© 2026 Student Portal. Built with React.</p>
      </footer>

    </div>
  );
}

export default Dashboard;