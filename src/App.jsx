import Home from "./page/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import SignUp from "./page/SignUp";
import Courses from "./page/ExploreCourses";
import Course from "./page/Course";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/course/:id" element={<Course/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
