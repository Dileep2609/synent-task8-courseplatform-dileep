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
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "https://coursehub-backend-vg0e.onrender.com/api/courses"
      );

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
    navigate("/");
  };

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory = category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="loader">
        <h2>Loading Courses...</h2>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Hero Section */}
      <div className="hero-section">
        <h1>Welcome Back, {user?.name || "Student"} 👋</h1>

        <p>
          Upgrade your skills with industry-ready courses, real-world projects
          and expert mentorship.
        </p>
      </div>

      {/* Header */}
      <div className="top-bar">
        <h1>Explore Courses</h1>

        <div className="top-buttons">
          <button
            className="primary-btn"
            onClick={() => navigate("/mycourses")}
          >
            My Courses
          </button>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h2>{courses.length}</h2>
          <p>Total Courses</p>
        </div>

        <div className="stat-card">
          <h2>5000+</h2>
          <p>Active Students</p>
        </div>

        <div className="stat-card">
          <h2>4.9 ⭐</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Placement Support</p>
        </div>
      </div>

      {/* Search */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search courses..."
          className="search-bar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>All</option>
          <option>Programming</option>
          <option>Frontend</option>
          <option>AI</option>
          <option>Cloud</option>
          <option>Security</option>
          <option>DevOps</option>
          <option>Mobile</option>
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
                <span>👨‍🎓 {course.students}</span>
              </div>

              <div className="meta">
                <span>👨‍🏫 {course.instructor}</span>
              </div>

              <div className="meta">
                <span>⏱ {course.duration}</span>
              </div>

              <h2 className="price">₹{course.price}</h2>

              <div className="card-buttons">
                <button
                  className="details-btn"
                  onClick={() => navigate(`/course/${course._id}`)}
                >
                  View Details
                </button>

                <button
                  className="enroll-btn"
                  onClick={() => navigate(`/enroll/${course._id}`)}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h2>No Courses Found</h2>
            <p>Try another keyword or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Courses;
