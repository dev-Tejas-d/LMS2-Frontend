import { ArrowRight, Code2, Database, Palette } from "lucide-react";
import CourseCard from "../CourseCard/CourseCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const featuredCourses = [
  {
    id: "design-systems",
    title: "Design Systems & UI Architecture",
    description:
      "Build scalable, accessible component libraries with React, Tailwind CSS, and modern design tokens.",
    badge: "Featured",
    category: "Design",
    level: "Intermediate",
    duration: "6h 45m",
    lessons: 18,
    rating: "4.9",
    icon: Palette,
  },
  {
    id: "fullstack-react",
    title: "Full-Stack React & Modern APIs",
    description:
      "Ship production web apps with type-safe routing, state management, and clean REST integrations.",
    badge: "Popular",
    category: "Engineering",
    level: "All Levels",
    duration: "11h 20m",
    lessons: 32,
    rating: "4.8",
    icon: Code2,
  },
  {
    id: "data-modeling",
    title: "Database Design & Query Optimization",
    description:
      "Learn relational modeling, indexing strategies, and performance tuning for high-throughput apps.",
    badge: "New",
    category: "Backend",
    level: "Advanced",
    duration: "8h 10m",
    lessons: 22,
    rating: "4.9",
    icon: Database,
  },
];

function CoursesCTA() {
  return (
    <section
      id="coursesCTA"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Badge variant="outline" className="mb-2.5">
            Curriculum
          </Badge>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Featured Courses
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Practical, self-paced programs designed by industry practitioners.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          nativeButton={false}
          render={<a href="#courses" />}
        >
          Explore more
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  );
}

export default CoursesCTA;
