import React from "react";
import DoctorCard from "./DoctorCard";

const DoctorList = () => {
  const doctors = [
    { name: "Dr. Sharma", speciality: "Cardiologist", available: true },
    { name: "Dr. Mehta", speciality: "Dentist", available: false },
    { name: "Dr. Khan", speciality: "Neurologist", available: true },
  ];

  return (
    <div>
      <h2>Our Doctors</h2>

      {doctors.map((doc, index) => (
        <DoctorCard
          key={index}
          name={doc.name}
          speciality={doc.speciality}
          available={doc.available}
        />
      ))}
    </div>
  );
};

export default DoctorList;

