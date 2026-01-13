import React from "react";
import "./Landing.css";

const Landing = ({ onBookClick }) => {
  return (
    <section className="landing">
      <h1 class="bhaag">Welcome to SmartCare</h1>
      <p class="chl">Your healthcare appointment, simplified.</p>
      <button className="book-btn" onClick={onBookClick}>
        Book Appointment
      </button>
    </section>
  );
};

export default Landing;

