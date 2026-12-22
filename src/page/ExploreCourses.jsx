import { useEffect, useState } from "react";
import CourseCard from "@/components/CourseCard/CourseCard";
import Navbar from "@/components/Navbar/Navbar";

function Courses() {
  const [courses, setCourses] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      const courseRes = await fetch("http://localhost:3000/api/course/courses");
      const course = await courseRes.json();

      if(course.success){
        setCourses([...course.data]);
      }else{
        setCourses(null);
      }
    };

    fetchCourse();
  }, []);

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="grid grid-cols-3 gap-5">
                {
                    courses && courses.map((c)=>(
                        <CourseCard key={c._id} id={c._id}  title={c.courseName} description={c.courseDescription}/>
                    ))
                }
            </div>
      </section>
    </>
  );
}

export default Courses;
