import { Award, BookOpen, ChevronRight, GraduationCap, Users } from "lucide-react";
import hero_img from "../../assets/hero_img.png";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Badge variant="secondary" className="gap-1.5 px-3 py-1">
            <GraduationCap className="size-3.5" />
            Self-paced learning platform
          </Badge>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Learn new skills.{" "}
            <span className="text-muted-foreground">Build your future.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Explore expert-led courses, learn at your own pace, and gain the
            knowledge you need to turn your ambitions into achievements.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              nativeButton={false}
              render={<a href="#courses" />}
            >
              Get started
              <ChevronRight data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              nativeButton={false}
              render={<a href="#contact" />}
            >
              Contact sales team
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-foreground" />
              <span>120+ Courses</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="size-4 text-foreground" />
              <span>15k+ Learners</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="size-4 text-foreground" />
              <span>Verified Certificates</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-4xl bg-muted/50 p-2.5 shadow-md ring-1 ring-foreground/5">
            <img
              className="w-full rounded-3xl object-cover"
              src={hero_img}
              alt="Students learning across devices"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
