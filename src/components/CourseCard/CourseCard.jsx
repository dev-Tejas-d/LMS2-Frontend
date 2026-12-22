import { ArrowRight, BookOpen, Clock, Layers, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";

function CourseCard({
  title = "Modern Frontend Engineering",
  description = "Master component architecture, accessibility, and responsive design systems from scratch.",
  badge = "Featured",
  category = "Development",
  level = "Intermediate",
  duration = "8h 30m",
  lessons = 24,
  rating = "4.9",
  icon: CoverIcon = Layers,
  id
}) {
  return (
    <Card className="flex h-full flex-col justify-between pt-0 transition-shadow duration-200 hover:shadow-lg">
      <div>
        <div className="relative flex aspect-video w-full items-center justify-center border-b border-border/70 bg-linear-to-br from-muted via-secondary to-background">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-background text-foreground shadow-sm ring-1 ring-border">
            <CoverIcon className="size-6" />
          </div>
          <div className="absolute top-4 left-4">
            <Badge
              variant="outline"
              className="bg-background/85 backdrop-blur-xs"
            >
              {category}
            </Badge>
          </div>
        </div>

        <CardHeader className="pt-6">
          <CardAction>
            <Badge variant="secondary">{badge}</Badge>
          </CardAction>
          <CardTitle className="line-clamp-1">{title}</CardTitle>
          <CardDescription className="line-clamp-2">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" />
              {duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="size-3.5" />
              {lessons} lessons
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-foreground">
              <Star className="size-3.5 fill-current" />
              {rating}
            </span>
          </div>
        </CardContent>
      </div>

      <CardFooter className="flex items-center justify-between gap-3 border-t border-border/60 pt-4">
        <span className="text-xs font-medium text-muted-foreground">
          {level}
        </span>
        <Link to={"/course/" + id}>
          <Button size="sm" className="ml-auto">
            View Course
            <ArrowRight data-icon="inline-end" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}

export default CourseCard;
