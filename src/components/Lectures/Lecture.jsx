import { BookOpen, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LectureList from "./LectureList";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "@/Context/AuthProvider";

function Lecture({ courseId }) {
  const [lectures, setLectures] = useState([]);
  const { userState } = useContext(AuthContext);

  useEffect(() => {
    const fetchLecture = async () => {
      try {
        const lecRes = await fetch(
          `http://localhost:3000/api/course/courseLecture/${courseId}`
        );

        const lecture = await lecRes.json();
        setLectures(lecture.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetchLecture();
  }, [courseId]);

  const visibleLectures = userState
    ? lectures
    : lectures.slice(0, 3);

  const lockedLectures = !userState && lectures.length > 3;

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
            {userState
              ? `${lectures.length} Lessons`
              : `${visibleLectures.length} of ${lectures.length} Lessons`}
          </span>
        </div>

        <div className="divide-y">
          {visibleLectures.map((lecture, index) => (
            <LectureList
              key={lecture._id}
              lecture={lecture}
              index={index}
            />
          ))}

          {lockedLectures && (
            <div className="space-y-3 p-5">
              {lectures.slice(3).map((lecture, index) => (
                <div
                  key={lecture._id}
                  className="flex items-center justify-between rounded-lg border bg-muted/40 p-4 opacity-70"
                >
                  <div className="flex items-center gap-3">
                    <Lock className="size-4 text-muted-foreground" />

                    <div>
                      <p className="text-sm font-medium">
                        Lecture {index + 4}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {lecture.Title}
                      </p>
                    </div>
                  </div>

                  <Badge variant="outline">Locked</Badge>
                </div>
              ))}

              <p className="pt-2 text-center text-sm text-muted-foreground">
                Login to access all course lectures.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Lecture;