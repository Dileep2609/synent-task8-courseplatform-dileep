import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Enroll() {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "enrollmentData",
      JSON.stringify({
        courseId: id,
        name,
        phone,
        address,
      })
    );

    navigate("/payment");
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Course Enrollment</h2>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button type="submit">Proceed To Payment</button>
      </form>
    </div>
  );
}

export default Enroll;
