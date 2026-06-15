import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Payment() {
  const navigate = useNavigate();

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [loading, setLoading] = useState(false);

  const enrollmentData = JSON.parse(localStorage.getItem("enrollmentData"));

  const payNow = async () => {
    if (!cardNumber || !expiry || !cvv) {
      alert("Please fill all payment details");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await axios.post(
        "https://coursehub-backend-vg0e.onrender.com/api/enrollments",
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
      alert(error.response?.data?.message || "Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>💳 Secure Payment</h2>

        <p
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            marginBottom: "20px",
          }}
        >
          Complete your payment to unlock the course.
        </p>

        <div
          style={{
            background: "#334155",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        >
          <h3>Enrollment Summary</h3>

          <p>Student: {enrollmentData?.name || "Student"}</p>

          <p>Email: {enrollmentData?.email || "N/A"}</p>

          <p>Phone: {enrollmentData?.phone || "N/A"}</p>
        </div>

        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <input
          type="text"
          placeholder="MM / YY"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
        />

        <input
          type="password"
          placeholder="CVV"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
        />

        <button onClick={payNow}>
          {loading ? "Processing Payment..." : "Pay & Enroll"}
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: "#94a3b8",
          }}
        >
          🔒 Your payment information is secure.
        </p>
      </div>
    </div>
  );
}

export default Payment;
