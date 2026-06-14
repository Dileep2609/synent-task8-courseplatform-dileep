import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const res = await axios.get("http://localhost:5000/api/courses");

      setCourses(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return <div className="loader">Loading Courses...</div>;
  }

  return (
    <div className="page">
      {/* Welcome Section */}
      <div className="welcome-box">
        <h1>Welcome {user?.name || "Student"} 👋</h1>

        <p>Continue your learning journey with CourseHub.</p>
      </div>

      {/* Top Bar */}
      <div className="top-bar">
        <h1>Available Courses</h1>

        <div className="top-buttons">
          <button className="small-btn" onClick={() => navigate("/mycourses")}>
            My Courses
          </button>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Students</p>
        </div>

        <div className="stat-card">
          <h2>4.9 ★</h2>
          <p>Average Rating</p>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Courses..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <div className="filter-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Programming</option>
          <option>Web Development</option>
          <option>AI & ML</option>
          <option>Cloud Computing</option>
          <option>Cyber Security</option>
        </select>
      </div>

      {/* Courses */}
      <div className="course-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div key={course._id} className="course-card">
              <img src={course.image} alt={course.title} />

              <span className="badge">{course.category}</span>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="meta">
                <span>⭐ {course.rating}</span>

                <span>👨‍🏫 {course.instructor}</span>
              </div>

              <div className="meta">
                <span>⏱ {course.duration}</span>

                <span>👨‍🎓 {course.students}</span>
              </div>

              <h2>₹{course.price}</h2>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  padding: "10px",
                }}
              >
                <button
                  className="small-btn"
                  onClick={() => navigate(`/course/${course._id}`)}
                >
                  View Details
                </button>

                <button
                  className="small-btn"
                  onClick={() => navigate(`/enroll/${course._id}`)}
                >
                  Enroll
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h2>No Courses Found</h2>
            <p>Try a different search keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
