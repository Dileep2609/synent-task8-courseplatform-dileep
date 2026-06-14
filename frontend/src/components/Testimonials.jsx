function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "The Full Stack course helped me get my first internship.",
    },
    {
      name: "Priya Patel",
      text: "Excellent instructors and real-world projects.",
    },
    {
      name: "Amit Kumar",
      text: "The Machine Learning course was fantastic.",
    },
  ];

  return (
    <section className="testimonials">
      <h2>What Our Students Say</h2>

      <div className="testimonial-grid">
        {reviews.map((review, index) => (
          <div key={index} className="testimonial-card">
            <h3>{review.name}</h3>
            <p>{review.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
