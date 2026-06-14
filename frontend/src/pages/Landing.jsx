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
            Learn Skills That Build
            <span className="highlight"> Successful Careers</span>
          </h1>

          <p>
            Master Full Stack Development, Java, Python, AI, Cloud Computing,
            and Cyber Security through industry-level projects and expert
            mentorship.
          </p>

          <div className="hero-buttons">
            <button
              className="explore-btn"
              onClick={() => navigate("/courses")}
            >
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

      {/* Featured Categories */}
      <section className="categories">
        <h2>Popular Categories</h2>

        <div className="category-grid">
          <div className="category-card">💻 Web Development</div>
          <div className="category-card">☕ Java Programming</div>
          <div className="category-card">🐍 Python Development</div>
          <div className="category-card">🤖 AI & Machine Learning</div>
          <div className="category-card">☁️ Cloud Computing</div>
          <div className="category-card">🔐 Cyber Security</div>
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
