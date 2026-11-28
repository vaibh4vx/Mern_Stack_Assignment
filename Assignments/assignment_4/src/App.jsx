import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import StudentCard from "./StudentCard";


function App() {

  return (
    <div>

      <h1>Student Attendance System</h1>

      <div className="container">

        <StudentCard
          name="Rahul"
          rollNo="101"
          course="MCA"
        />

        <StudentCard
          name="Aman"
          rollNo="102"
          course="BCA"
        />

        <StudentCard
          name="Priya"
          rollNo="103"
          course="B.Tech"
        />

      </div>

    </div>
  );

}

export default App;



