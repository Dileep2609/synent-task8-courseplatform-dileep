import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Landing() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">
            🚀 India's Fast Growing Learning Platform
          </span>

          <h1>
            Learn Today.
            <span className="highlight"> Lead Tomorrow.</span>
          </h1>

          <p>
            Unlock your potential with industry-focused courses designed by
            experts. Learn Full Stack Development, Java, Python, AI, Cloud
            Computing, Cyber Security and more through hands-on projects,
            real-world case studies and career-focused learning paths.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn" onClick={() => navigate("/login")}>
              Explore Courses
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/register")}
            >
              Get Started
            </button>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats">
        <div className="stat-box">
          <h2>5000+</h2>
          <p>Students Enrolled</p>
        </div>

        <div className="stat-box">
          <h2>50+</h2>
          <p>Premium Courses</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <p>Expert Mentors</p>
        </div>

        <div className="stat-box">
          <h2>4.9 ★</h2>
          <p>Student Rating</p>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="categories">
        <h2>Popular Categories</h2>

        <div className="category-grid">
          <div className="category-card">💻 Full Stack Development</div>

          <div className="category-card">☕ Java Programming</div>

          <div className="category-card">🐍 Python Development</div>

          <div className="category-card">⚛️ React Development</div>

          <div className="category-card">🤖 AI & Machine Learning</div>

          <div className="category-card">☁️ Cloud Computing</div>

          <div className="category-card">🔐 Cyber Security</div>

          <div className="category-card">📊 Data Structures & Algorithms</div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="categories">
        <h2>Why Choose CourseHub?</h2>

        <div className="category-grid">
          <div className="category-card">📚 Industry-Oriented Courses</div>

          <div className="category-card">🎯 Project-Based Learning</div>

          <div className="category-card">👨‍🏫 Expert Mentorship</div>

          <div className="category-card">💼 Career Guidance</div>

          <div className="category-card">📈 Placement Assistance</div>

          <div className="category-card">🏆 Certification Programs</div>
        </div>
      </section>

      {/* Learning Benefits */}
      <section className="categories">
        <h2>What You'll Get</h2>

        <div className="category-grid">
          <div className="category-card">📝 Real World Projects</div>

          <div className="category-card">🎥 Video Based Learning</div>

          <div className="category-card">📂 Downloadable Resources</div>

          <div className="category-card">📜 Course Completion Certificate</div>

          <div className="category-card">💬 Community Support</div>

          <div className="category-card">🚀 Career Growth Opportunities</div>
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Landing;
