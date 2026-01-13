import React, { useState, useEffect } from "react";
import "./Home.css";
import DoctorCard from "./DoctorCard";

// const doctors = [
//   { name: "Dr. Sharma", speciality: "Cardiologist", available: true },
//   { name: "Dr. Mehta", speciality: "Dermatologist", available: true },
//   { name: "Dr. Khan", speciality: "Neurologist", available: false },
// ];

const Home = ({ onDoctorSelect }) => {
  const [doctors, setDoctors] = useState([]); // state to store backend doctors

  // Fetch doctors from backend
  useEffect(() => {
    fetch("http://localhost:5001/doctors") // backend endpoint
      .then((res) => res.json())
      .then((data) => {
        setDoctors(data); // save backend data in state
      })
      .catch((err) => console.error("Error fetching doctors:", err));
  }, []);

  return (

    <div style={{padding: "20px"
    }}>
      <h1 class ="abe">Our Doctors</h1>

     <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "10px",
        }}
      >
      

      {doctors.map((doc, index) => (
        <DoctorCard
          key={doc.id || index}
          name={doc.name}
          speciality={doc.speciality || doc.specialization}
          available={doc.available !== undefined ? doc.available : true}
          onClick={() => {
            if (doc.available !== false) {
              onDoctorSelect(doc.name);
            } else {
              alert("This doctor is not available!");
            }
          }}
        />
      ))}
    </div>
    </div>
  );
};


export default Home;