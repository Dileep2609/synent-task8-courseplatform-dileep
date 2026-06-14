import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Payment() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const payNow = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const enrollmentData = JSON.parse(localStorage.getItem("enrollmentData"));

      await axios.post(
        "http://localhost:5000/api/enrollments",
        {
          courseId: enrollmentData.courseId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/success");
    } catch (error) {
      alert(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Secure Payment 💳</h2>

        <input placeholder="Card Number" />
        <input placeholder="MM / YY" />
        <input placeholder="CVV" />

        <button onClick={payNow}>
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

export default Payment;
