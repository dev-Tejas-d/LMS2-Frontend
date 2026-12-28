
import { Play, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function LectureList({ lecture, index }) {
  return (
    <div className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-muted/40 sm:gap-6">

      {/* Lecture Number */}
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-semibold text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Lecture Details */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold sm:text-base">
          {lecture.Title}
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground sm:text-sm">
          {lecture.description}
        </p>

        <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock3 className="size-3.5" />
          {lecture.duration}
        </div>
      </div>

      {/* Play Button */}
      <Link to={lecture.VideoURL}>
      
      <Button
        variant="ghost"
        size="icon"
        className="size-10 shrink-0 rounded-full text-muted-foreground group-hover:text-primary"
        aria-label={`Play ${lecture.title}`}
      >
        <Play className="size-5 fill-current" />
      </Button>
      </Link>

    </div>
  );
}

export default LectureList;
