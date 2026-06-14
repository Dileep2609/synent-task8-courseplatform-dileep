import { Link } from "react-router-dom";

function Success() {
  return (
    <div className="success-page">
      <div className="success-card">
        <h1>🎉 Enrollment Successful!</h1>

        <p>
          Congratulations! Your course has been added to your learning
          dashboard.
        </p>

        <Link to="/mycourses">
          <button className="small-btn">Go To My Courses</button>
        </Link>
      </div>
    </div>
  );
}

export default Success;
