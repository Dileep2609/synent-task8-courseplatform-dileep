import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "https://coursehub-backend-vg0e.onrender.com/api/enrollments/my-courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCourses(res.data.courses || res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load enrolled courses");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loader">Loading Your Courses...</div>;
  }

  return (
    <div className="page">
      {/* Welcome Section */}
      <div className="welcome-box">
        <h1>Welcome Back, {user?.name || "Student"} 👋</h1>

        <p>
          Continue your learning journey and build your career with CourseHub.
        </p>
      </div>

      {/* Top Bar */}
      <div className="top-bar">
        <h1>My Learning Dashboard</h1>

        <button className="small-btn" onClick={() => navigate("/courses")}>
          Browse Courses
        </button>
      </div>

      {/* Dashboard Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{courses.length}</h2>
          <p>Enrolled Courses</p>
        </div>

        <div className="stat-card">
          <h2>120+</h2>
          <p>Learning Hours</p>
        </div>

        <div className="stat-card">
          <h2>4.9 ★</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>95%</h2>
          <p>Success Rate</p>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="no-results">
          <h2>No Courses Enrolled Yet 📚</h2>

          <p>Start learning by enrolling in a course.</p>

          <button className="small-btn" onClick={() => navigate("/courses")}>
            Explore Courses
          </button>
        </div>
      ) : (
        <div className="course-grid">
          {courses.map((item) => (
            <div className="course-card" key={item._id}>
              <img src={item.courseId?.image} alt={item.courseId?.title} />

              <span className="badge">{item.courseId?.category}</span>

              <h3>{item.courseId?.title}</h3>

              <p>{item.courseId?.description}</p>

              <div className="meta">
                <span>⭐ {item.courseId?.rating}</span>

                <span>👨‍🏫 {item.courseId?.instructor}</span>
              </div>

              <div className="meta">
                <span>⏱ {item.courseId?.duration}</span>

                <span>👨‍🎓 {item.courseId?.students}</span>
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  padding: "10px 20px",
                }}
              >
                <p
                  style={{
                    marginBottom: "8px",
                    color: "#cbd5e1",
                  }}
                >
                  Progress
                </p>

                <div
                  style={{
                    width: "100%",
                    height: "10px",
                    background: "#334155",
                    borderRadius: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "35%",
                      height: "100%",
                      background: "#38bdf8",
                      borderRadius: "20px",
                    }}
                  />
                </div>

                <p
                  style={{
                    marginTop: "8px",
                    color: "#38bdf8",
                    fontSize: "14px",
                  }}
                >
                  35% Completed
                </p>
              </div>

              <button className="small-btn">Continue Learning</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCourses;
