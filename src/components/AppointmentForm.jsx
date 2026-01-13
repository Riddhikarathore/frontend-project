import React, { useState } from "react";
import "./Appointment.css";


const AppointmentForm = ({ doctor, onSuccess }) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !date) {
      alert("Please fill all fields");
      return;     
    }
    onSuccess();

  };

  return (
    <div>
      <h2 class ="fox">Book Appointment with {doctor}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          class="inputss"
        />
        <br /><br />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          class ="inputss"
        />
        <br /><br />
        <button  class="he" type="submit">Book Appointment</button>
      </form>
    </div>
  );
};

export default AppointmentForm;



/*AI PROJECT – INTERVIEW READY EXPLANATION
🔹 Project Title

Shopping Trends Analysis using Python

🔹 One-Line Intro (yaad rakhna)

This project focuses on analyzing shopping data to identify customer behavior, trends, and seasonal patterns using Python.

🔹 AI / Data Project WORKFLOW (STEP BY STEP)
1️⃣ Data Collection

I worked with a structured dataset containing customer purchases, categories, and time-based data.

Cross question:
👉 What type of data?
Answer:

Tabular data in CSV format.

2️⃣ Data Preprocessing (VERY IMPORTANT)

In preprocessing, I cleaned the data by handling missing values, removing duplicates, and correcting data formats so that the data could be used for analysis.

Preprocessing me kya kiya:

Missing values check

Duplicate rows remove

Column formatting

Data type correction

Cross question:
👉 Why preprocessing is needed?
Answer:

Raw data is often messy. Preprocessing improves data quality and ensures accurate results.

3️⃣ Exploratory Data Analysis (EDA)

I performed EDA to understand patterns and trends using Python libraries.

EDA me:

Most purchased categories

Seasonal buying trends

Customer preferences

Cross question:
👉 EDA kya hota hai?
Answer:

Exploratory Data Analysis is used to understand data using statistics and visualizations before building models.

4️⃣ Visualization

I created visualizations using Matplotlib to represent trends clearly.

Examples:

Bar charts

Line graphs

Frequency plots

Cross question:
👉 Visualization kyu important hai?
Answer:

It helps convert raw data into meaningful insights that are easy to understand.

5️⃣ Insights & Results

Based on the analysis, I identified seasonal demand patterns and customer buying behavior which can help businesses improve marketing strategies.



🔹 PROJECT SUMMARY (SHORT VERSION)




I analyzed shopping data using Python by cleaning the data, performing exploratory analysis, and visualizing trends to derive useful business insights.

🧠 BASIC QUESTIONS + EASY ANSWERS (AI / PYTHON)
Q1️⃣ What is Python?

Python is a high-level, easy-to-read programming language widely used in data analysis, AI, and web development.

Q2️⃣ Why Python for AI?

Python has powerful libraries, simple syntax, and strong community support, which makes it ideal for AI and data analysis.

Q3️⃣ What libraries did you use?

I used Pandas for data handling, Matplotlib for visualization, and NumPy for numerical operations.

Q4️⃣ What is Pandas?

Pandas is a Python library used to work with structured data like tables.

Q5️⃣ What is a DataFrame?

A DataFrame is a table-like structure in Pandas with rows and columns.

Q6️⃣ What is Machine Learning?

Machine Learning is a technique where systems learn patterns from data and make predictions or decisions.

(⚠️ Agar deep puchhe toh bol dena:)

My project was focused more on data analysis rather than advanced ML models.

Q7️⃣ Did you train any ML model?

SAFE ANSWER (VERY IMPORTANT):

In this project, my focus was mainly on data preprocessing and analysis. I am currently learning ML models.

🔥 Ye bolna perfect hai.

Q8️⃣ What is data preprocessing?

Data preprocessing means cleaning and preparing raw data so it can be used for analysis or model building.

Q9️⃣ What is EDA?

EDA is the process of analyzing datasets to summarize main characteristics using visual methods.

Q🔟 What skills did you gain?

I improved my Python skills, learned data preprocessing, analysis techniques, and how to derive insights from real-world data.*/


/*Machine Learning Models – Simple Classification
1️⃣ Regression Models (Numeric Output)

👉 Jab output number hota hai

Examples:

Linear Regression

Multiple Linear Regression

Use case:
Price prediction, sales prediction

2️⃣ Classification Models (Categorical Output)

👉 Jab output category / label hota hai

Examples:

Logistic Regression

K-Nearest Neighbors (KNN)

Decision Tree (basic level)

Use case:
Spam / Not Spam, Yes / No, High / Low

3️⃣ Clustering Models (Unsupervised)

👉 Jab data labeled nahi hota

Examples:

K-Means Clustering

Use case:
Customer segmentation

(⚠️ Agar sure nahi ho toh bol dena:

I am aware of the concept but haven’t implemented it yet.)

4️⃣ Dimensionality Reduction (Optional Mention)

👉 Jab features zyada ho jaate hain

Example:

PCA (Principal Component Analysis)

🧠 Interview Me Kaise Bolna (SAFE SCRIPT)

At a basic level, machine learning models are mainly categorized into regression, classification, and clustering models.
I have implemented basic regression and classification models to understand the ML workflow.*/
