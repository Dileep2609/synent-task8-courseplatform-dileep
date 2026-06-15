import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Enroll() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !address) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem(
      "enrollmentData",
      JSON.stringify({
        courseId: id,
        name,
        email,
        phone,
        address,
      })
    );

    navigate("/payment");
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>📚 Course Enrollment</h2>

        <p
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#cbd5e1",
          }}
        >
          Complete your details to continue with course enrollment.
        </p>

        <input
          type="text"
          placeholder="Enter Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="tel"
          placeholder="Enter Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button type="submit">Continue To Payment →</button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: "#94a3b8",
          }}
        >
          Secure enrollment process powered by CourseHub
        </p>
      </form>
    </div>
  );
}

export default Enroll;
