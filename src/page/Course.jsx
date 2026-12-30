import Navbar from "@/components/Navbar/Navbar";
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import {
  BookOpen,
  Clock3,
  GraduationCap,
  CheckCircle2,
  PlayCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Lecture from "@/components/Lectures/Lecture";
import AuthProvider from "@/Context/AuthProvider";

function Course() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCrsInfo = async () => {
      const courseRes = await fetch(
        `http://localhost:3000/api/course/getcourse/${id}`,
      );
      const course = await courseRes.json();
      if (!course.success) {
        return (
          <>
            <h1>Course not found!</h1>
          </>
        );
      }

      setCourse(course.data);
    };

    fetchCrsInfo();
  }, []);

    const learningPoints = [
    "Understand fundamental mathematical concepts",
    "Master algebra and calculus",
    "Learn coordinate geometry in depth",
    "Develop advanced problem-solving skills",
  ];

  return (
    <>
      <Navbar />
      <section>
      {
        course &&
        <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="border-b bg-muted/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:items-center">
              <div>
                <Badge variant="secondary" className="mb-6 gap-2">
                  <Sparkles className="size-3.5" />
                  Featured Course
                </Badge>

                <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  {course.courseName}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                  {course.courseDescription}
                </p>

                <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <BookOpen className="size-5 text-primary" />
                    Comprehensive lessons
                  </span>

                  <span className="flex items-center gap-2">
                    <GraduationCap className="size-5 text-primary" />
                    Expert-led learning
                  </span>

                  <span className="flex items-center gap-2">
                    <PlayCircle className="size-5 text-primary" />
                    Online learning
                  </span>
                </div>
              </div>

              {/* Pricing Card */}
              <Card className="overflow-hidden shadow-xl">
                <div className="flex aspect-video items-center justify-center bg-linear-to-br from-primary/20 via-muted to-primary/5">
                  <div className="flex size-20 items-center justify-center rounded-3xl bg-background shadow-lg">
                    <GraduationCap className="size-10 text-primary" />
                  </div>
                </div>

                <CardHeader>
                  <p className="text-sm text-muted-foreground">Course price</p>
                  <CardTitle className="text-4xl">
                    ₹{course.coursePrice.toLocaleString("en-IN")}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                  <Button className="w-full" size="lg">
                    Enroll Now
                    <ArrowRight className="ml-2 size-4" />
                  </Button>

                  <div className="space-y-3 border-t pt-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-4 text-primary" />
                      Complete course access
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ShieldCheck className="size-4 text-primary" />
                      Secure enrollment
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock3 className="size-4 text-primary" />
                      Learn at your own pace
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Course Content */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                About this course
              </h2>

              <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
                {course.courseDescription}
              </p>

              <div className="mt-12">
                <h2 className="text-2xl font-bold">What you'll learn</h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {learningPoints.map((point, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" />
                      <p className="text-sm leading-6 text-muted-foreground">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Information Sidebar */}
            <aside>
              <Card>
                <CardHeader>
                  <CardTitle>Course information</CardTitle>
                </CardHeader>

                <CardContent className="space-y-5">
                  <div className="flex justify-between gap-3">
                    <span className="text-sm text-muted-foreground">
                      Course
                    </span>
                    <span className="max-w-40 text-right text-sm font-medium">
                      {course.courseName}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Price</span>
                    <span className="text-sm font-semibold">
                      ₹{course.coursePrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Format
                    </span>
                    <span className="text-sm font-medium">Online</span>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </section>
      </main>}
      <Lecture courseId = {id}/>
      </section>
    </>
  );
}

export default Course;
