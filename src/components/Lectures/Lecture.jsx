import { BookOpen, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LectureList from "./LectureList";
import { useEffect, useState } from "react";

function Lecture({ courseId }) {
  // Sample data for UI
//   const lectures = [
//     {
//       _id: "1",
//       title: "Introduction to Mathematics",
//       description: "Understand the fundamentals and course structure.",
//       duration: "18:30",
//       url: "https://www.youtube.com/watch?v=QDia3e12czc",
//     },
//     {
//       _id: "2",
//       title: "Number Systems",
//       description: "Learn natural, whole, integer and rational numbers.",
//       duration: "25:45",
//       url: "https://www.youtube.com/watch?v=QDia3e12czc",
//     },
//     {
//       _id: "3",
//       title: "Algebra Fundamentals",
//       description: "Introduction to algebraic expressions and equations.",
//       duration: "32:10",
//     },
//     {
//       _id: "4",
//       title: "Quadratic Equations",
//       description: "Learn methods to solve quadratic equations.",
//       duration: "28:15",
//       url: "https://www.youtube.com/watch?v=QDia3e12czc",
//     },
//     {
//       _id: "5",
//       title: "Introduction to Calculus",
//       description: "Understand limits and the basics of differentiation.",
//       duration: "35:20",
//       url: "https://www.youtube.com/watch?v=QDia3e12czc",
//     },
//   ];

  const [lectures, setLectures] = useState("");

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const lecRes = await fetch(`http://localhost:3000/api/course/courseLecture/${courseId}`);
        const lecture = await lecRes.json();

        setLectures(lecture.data);
      } catch (error) {
        console.log(error);
      }
    };


    fetchLecture();
  }, []);


  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Course Curriculum
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Explore all the lectures included in this course.
          </p>
        </div>

        <Badge variant="secondary" className="w-fit px-3 py-1.5">
          <BookOpen className="mr-2 size-4" />
          {lectures.length} Lectures
        </Badge>
      </div>

      <div className="overflow-hidden rounded-xl border bg-card">
        <div className="flex items-center justify-between border-b bg-muted/40 px-5 py-4">
          <span className="text-sm font-semibold">Lecture Content</span>
          <span className="text-xs text-muted-foreground">
            {lectures.length} Lessons
          </span>
        </div>

        <div className="divide-y">
          {lectures && lectures.map((lecture) => (
            <LectureList key={lecture._id} lecture={lecture}  />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Lecture;
