import React from "react";
import "./DoctorCard.css";


<div class ="doctorsection"></div>

const DoctorCard = ({ name, speciality, available, onClick }) => {
  return (
    <div
      className="doctor-card"
      onClick={onClick}
      style={{ cursor: available ? "pointer" : "not-allowed" }}
    >
      <h3>{name}</h3>
      
      <p class ="nahi"> {speciality}</p>
      <p class= "please">Status: {available ? "Available" : "Not Available"}</p>
    </div>
  );
};

export default DoctorCard;
