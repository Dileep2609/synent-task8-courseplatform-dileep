import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddCourse() {
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: "",
    image: "",
    category: "",
    instructor: "",
    duration: "",
    rating: "",
    students: "",
  });

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "https://coursehub-backend-vg0e.onrender.com/api/courses/add",
        course
      );

      alert("Course Added Successfully");

      navigate("/courses");
    } catch (error) {
      alert("Failed to Add Course");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Add New Course</h2>

        <input
          name="title"
          placeholder="Course Title"
          onChange={handleChange}
        />

        <input
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <input name="price" placeholder="Price" onChange={handleChange} />

        <input name="image" placeholder="Image URL" onChange={handleChange} />

        <input name="category" placeholder="Category" onChange={handleChange} />

        <input
          name="instructor"
          placeholder="Instructor"
          onChange={handleChange}
        />

        <input name="duration" placeholder="Duration" onChange={handleChange} />

        <input name="rating" placeholder="Rating" onChange={handleChange} />

        <input
          name="students"
          placeholder="Students Count"
          onChange={handleChange}
        />

        <button type="submit">Add Course</button>
      </form>
    </div>
  );
}

export default AddCourse;
