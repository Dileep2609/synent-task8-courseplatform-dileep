import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const res = await axios.get(
        `https://coursehub-backend-vg0e.onrender.com/api/courses/${id}`
      );

      setCourse(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!course) {
    return <div className="loader">Loading Course...</div>;
  }

  return (
    <div className="page">
      <div className="details-card">
        <img src={course.image} alt={course.title} className="details-image" />

        <div className="details-content">
          <span className="badge">{course.category}</span>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <div className="details-info">
            <p>⭐ Rating: {course.rating}</p>
            <p>👨‍🏫 Instructor: {course.instructor}</p>
            <p>👨‍🎓 Students: {course.students}</p>
            <p>⏱ Duration: {course.duration}</p>
          </div>

          <h2>₹{course.price}</h2>

          <button
            className="small-btn"
            onClick={() => navigate(`/enroll/${course._id}`)}
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseDetails;
