import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Home from "./components/Home";
import AppointmentForm from "./components/AppointmentForm";
import Success from "./components/Success";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing"); // landing / doctors / book / success
  const [selectedDoctor, setSelectedDoctor] = useState("");

  return (
    <div>
      <Navbar />

      {page === "landing" && (
        <Landing onBookClick={() => setPage("doctors")} />
      )}

      {page === "doctors" && (
        <Home
          onDoctorSelect={(doctorName) => {
            setSelectedDoctor(doctorName);
            setPage("book");
          }}
        />
      )}

      {page === "book" && (
        <AppointmentForm
          doctor={selectedDoctor}
          onSuccess={() => setPage("success")}
        />
      )}

      {page === "success" && <Success />}
    </div>
  );
}

export default App;


// "My project is called SmartCare. It’s a healthcare appointment booking application built using React. The purpose of the project is to make booking doctor appointments easy and interactive for users."

// Bol ye confidently — purpose aur problem solve karna batao.

// 2️⃣ My Learning Journey

// "Before starting this project, I learned HTML, CSS, and JavaScript. Recently, I started learning React, which is a JavaScript library for building dynamic user interfaces."

// "This project helped me understand React concepts like components, props, state management, event handling, and conditional rendering."

// 3️⃣ Setup / Installation (How I started)

// Node.js installation

// "First, I installed Node.js because React requires Node to run and manage dependencies using npm (Node Package Manager)."

// Create React App

// "I used npx create-react-app smartcare to create a new React project. This automatically created a project structure with src, public folders and all necessary dependencies."

// VS Code setup

// "I opened the project in VS Code and used the integrated terminal to run commands like npm start to run the app in development mode."

// Bol ye confidently, aur agar puchte hai npx ka error → bol: “I learned about Execution Policy in Windows PowerShell and set it to RemoteSigned so scripts could run safely.”

// 4️⃣ Project Structure

// "I divided my project into several components for modularity and reusability:"

// Navbar – The top navigation bar for branding and links.

// Landing – The welcome page with a “Book Appointment” button.

// Home / DoctorList – Shows all doctors as cards with name, specialty, and availability.

// DoctorCard – Each doctor is a card component. Reusable for all doctors.

// AppointmentForm – Form for booking an appointment. Includes validation for fields.

// Success – Confirmation message after booking.

// "Each component has its own CSS file to keep styling modular and maintainable."

// 5️⃣ React Concepts Used

// Components – “I created reusable components like DoctorCard, Navbar, and AppointmentForm, which help organize the UI.”

// Props – "I passed data to child components using props, like passing doctor name, specialty, and availability to DoctorCard."

// State (useState) –

// “I used state to manage the current step of the app (Landing → Doctors → Form → Success).”

// “I also used state for form inputs (name, date, selected doctor).”

// Event Handling –

// “Button clicks and form submission are handled using onClick and onSubmit.”

// Conditional Rendering –

// “Based on the state, I conditionally rendered components. For example, if the user clicks ‘Book Appointment’, the doctors list appears.”

// CSS Flexbox and Styling –

// “I used flexbox to display doctor cards in a row with proper spacing, hover effects for buttons and cards, and modular CSS per component.”

// 6️⃣ App Flow – Step by Step

// "The user experience is as follows:"

// Landing Page

// "User sees a welcome message and ‘Book Appointment’ button."

// Doctors List

// "Clicking the button shows doctor cards dynamically. Each card shows the doctor’s name, specialty, and availability."

// "The cursor changes to pointer on hover, indicating clickability."

// Appointment Form

// "Clicking on a doctor opens the appointment form with the selected doctor prefilled."

// "The form includes patient name, doctor selection, and date."

// "If any field is empty, the user sees an alert."

// Success Message

// "After submitting the form successfully, a confirmation message appears: 'Appointment booked successfully! Take care!'"

// Note: All steps happen on a single page using React’s state-based rendering, no page reload or routing is used.

// 7️⃣ Why React instead of plain HTML/CSS/JS

// "React makes it easy to create reusable components, manage state, and render dynamically without refreshing the page. Plain HTML/CSS/JS would require manual DOM updates and more complex logic for state management."

// 8️⃣ Challenges Faced

// Learning React for the first time and understanding component structure.

// Managing state transitions between landing, doctors, form, and success.

// Form validation and handling conditional rendering for success messages.

// Debugging ESLint / import errors when setting up components.

// "Overall, this project helped me understand React fundamentals and how to build an interactive front-end application.""My project is called SmartCare. It’s a healthcare appointment booking application built using React. The purpose of the project is to make booking doctor appointments easy and interactive for users."

// Bol ye confidently — purpose aur problem solve karna batao.

// 2️⃣ My Learning Journey

// "Before starting this project, I learned HTML, CSS, and JavaScript. Recently, I started learning React, which is a JavaScript library for building dynamic user interfaces."

// "This project helped me understand React concepts like components, props, state management, event handling, and conditional rendering."

// 3️⃣ Setup / Installation (How I started)

// Node.js installation

// "First, I installed Node.js because React requires Node to run and manage dependencies using npm (Node Package Manager)."

// Create React App

// "I used npx create-react-app smartcare to create a new React project. This automatically created a project structure with src, public folders and all necessary dependencies."

// VS Code setup

// "I opened the project in VS Code and used the integrated terminal to run commands like npm start to run the app in development mode."

// Bol ye confidently, aur agar puchte hai npx ka error → bol: “I learned about Execution Policy in Windows PowerShell and set it to RemoteSigned so scripts could run safely.”

// 4️⃣ Project Structure

// "I divided my project into several components for modularity and reusability:"

// Navbar – The top navigation bar for branding and links.

// Landing – The welcome page with a “Book Appointment” button.

// Home / DoctorList – Shows all doctors as cards with name, specialty, and availability.

// DoctorCard – Each doctor is a card component. Reusable for all doctors.

// AppointmentForm – Form for booking an appointment. Includes validation for fields.

// Success – Confirmation message after booking.

// "Each component has its own CSS file to keep styling modular and maintainable."

// 5️⃣ React Concepts Used

// Components – “I created reusable components like DoctorCard, Navbar, and AppointmentForm, which help organize the UI.”

// Props – "I passed data to child components using props, like passing doctor name, specialty, and availability to DoctorCard."

// State (useState) –

// “I used state to manage the current step of the app (Landing → Doctors → Form → Success).”

// “I also used state for form inputs (name, date, selected doctor).”

// Event Handling –

// “Button clicks and form submission are handled using onClick and onSubmit.”

// Conditional Rendering –

// “Based on the state, I conditionally rendered components. For example, if the user clicks ‘Book Appointment’, the doctors list appears.”

// CSS Flexbox and Styling –

// “I used flexbox to display doctor cards in a row with proper spacing, hover effects for buttons and cards, and modular CSS per component.”

// 6️⃣ App Flow – Step by Step

// "The user experience is as follows:"

// Landing Page

// "User sees a welcome message and ‘Book Appointment’ button."

// Doctors List

// "Clicking the button shows doctor cards dynamically. Each card shows the doctor’s name, specialty, and availability."

// "The cursor changes to pointer on hover, indicating clickability."

// Appointment Form

// "Clicking on a doctor opens the appointment form with the selected doctor prefilled."

// "The form includes patient name, doctor selection, and date."

// "If any field is empty, the user sees an alert."

// Success Message

// "After submitting the form successfully, a confirmation message appears: 'Appointment booked successfully! Take care!'"

// Note: All steps happen on a single page using React’s state-based rendering, no page reload or routing is used.

// 7️⃣ Why React instead of plain HTML/CSS/JS

// "React makes it easy to create reusable components, manage state, and render dynamically without refreshing the page. Plain HTML/CSS/JS would require manual DOM updates and more complex logic for state management."

// 8️⃣ Challenges Faced

// Learning React for the first time and understanding component structure.

// Managing state transitions between landing, doctors, form, and success.

// Form validation and handling conditional rendering for success messages.

// Debugging ESLint / import errors when setting up components.

// "Overall, this project helped me understand React fundamentals and how to build an interactive front-end application.""My project is called SmartCare. It’s a healthcare appointment booking application built using React. The purpose of the project is to make booking doctor appointments easy and interactive for users."

// Bol ye confidently — purpose aur problem solve karna batao.

// 2️⃣ My Learning Journey

// "Before starting this project, I learned HTML, CSS, and JavaScript. Recently, I started learning React, which is a JavaScript library for building dynamic user interfaces."

// "This project helped me understand React concepts like components, props, state management, event handling, and conditional rendering."

// 3️⃣ Setup / Installation (How I started)

// Node.js installation

// "First, I installed Node.js because React requires Node to run and manage dependencies using npm (Node Package Manager)."

// Create React App

// "I used npx create-react-app smartcare to create a new React project. This automatically created a project structure with src, public folders and all necessary dependencies."

// VS Code setup

// "I opened the project in VS Code and used the integrated terminal to run commands like npm start to run the app in development mode."

// Bol ye confidently, aur agar puchte hai npx ka error → bol: “I learned about Execution Policy in Windows PowerShell and set it to RemoteSigned so scripts could run safely.”

// 4️⃣ Project Structure

// "I divided my project into several components for modularity and reusability:"

// Navbar – The top navigation bar for branding and links.

// Landing – The welcome page with a “Book Appointment” button.

// Home / DoctorList – Shows all doctors as cards with name, specialty, and availability.

// DoctorCard – Each doctor is a card component. Reusable for all doctors.

// AppointmentForm – Form for booking an appointment. Includes validation for fields.

// Success – Confirmation message after booking.

// "Each component has its own CSS file to keep styling modular and maintainable."

// 5️⃣ React Concepts Used

// Components – “I created reusable components like DoctorCard, Navbar, and AppointmentForm, which help organize the UI.”

// Props – "I passed data to child components using props, like passing doctor name, specialty, and availability to DoctorCard."

// State (useState) –

// “I used state to manage the current step of the app (Landing → Doctors → Form → Success).”

// “I also used state for form inputs (name, date, selected doctor).”

// Event Handling –

// “Button clicks and form submission are handled using onClick and onSubmit.”

// Conditional Rendering –

// “Based on the state, I conditionally rendered components. For example, if the user clicks ‘Book Appointment’, the doctors list appears.”

// CSS Flexbox and Styling –

// “I used flexbox to display doctor cards in a row with proper spacing, hover effects for buttons and cards, and modular CSS per component.”

// 6️⃣ App Flow – Step by Step

// "The user experience is as follows:"

// Landing Page

// "User sees a welcome message and ‘Book Appointment’ button."

// Doctors List

// "Clicking the button shows doctor cards dynamically. Each card shows the doctor’s name, specialty, and availability."

// "The cursor changes to pointer on hover, indicating clickability."

// Appointment Form

// "Clicking on a doctor opens the appointment form with the selected doctor prefilled."

// "The form includes patient name, doctor selection, and date."

// "If any field is empty, the user sees an alert."

// Success Message

// "After submitting the form successfully, a confirmation message appears: 'Appointment booked successfully! Take care!'"

// Note: All steps happen on a single page using React’s state-based rendering, no page reload or routing is used.

// 7️⃣ Why React instead of plain HTML/CSS/JS

// "React makes it easy to create reusable components, manage state, and render dynamically without refreshing the page. Plain HTML/CSS/JS would require manual DOM updates and more complex logic for state management."

// 8️⃣ Challenges Faced

// Learning React for the first time and understanding component structure.

// Managing state transitions between landing, doctors, form, and success.

// Form validation and handling conditional rendering for success messages.

// Debugging ESLint / import errors when setting up components.

// "Overall, this project helped me understand React fundamentals and how to build an interactive front-end application."