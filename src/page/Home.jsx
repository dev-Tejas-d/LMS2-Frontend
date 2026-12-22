import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import CoursesCTA from "../components/CoursesCTA/CoursesCTA";

function Home() {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border" />
        </div>
        <CoursesCTA />
     
      </main>
      <footer className="border-t border-border bg-muted/30">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} LMS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#courses" className="transition-colors hover:text-foreground">
              Courses
            </a>
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
