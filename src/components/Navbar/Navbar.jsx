import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";
import { Button } from "@/components/ui/button";
import { AuthContext } from "@/Context/AuthProvider";

const navLinks = [
  { label: "Courses", href: "/courses" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userState, setUserState } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      const logout = await fetch("http://localhost:3000/api/users/logout", {
        method: "POST",
        credentials: "include",
      });
      const logoutRes = await logout.json();
      if (logoutRes.success) {
        setUserState(false);
      }
    } catch (err) {
      console.log("ERROR");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/home" className="flex items-center gap-2 focus:outline-none">
          <img
            src={logo}
            className="h-9 w-auto object-contain"
            alt="LMS logo"
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) => (
            <Link to={item.href}>
            <Button
              key={item.label}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              nativeButton={false}  
            >
              {item.label}
            </Button>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link to="/login">
            {userState ? (
              <Button onClick={() => handleLogout()} className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition">LOGOUT</Button>
            ) : (
              <Button variant="outline" className="w-full">
                Sign in
              </Button>
            )}
          </Link>
          <Button size="sm" nativeButton={false} render={<a href="#courses" />}>
            Get started
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className="w-full justify-start text-muted-foreground hover:text-foreground"
                nativeButton={false}
                render={
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                  />
                }
              >
                {item.label}
              </Button>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
            <Button variant="outline" className="w-full">
              Sign in
            </Button>
            <Button
              className="w-full"
              nativeButton={false}
              render={
                <a href="#courses" onClick={() => setMobileMenuOpen(false)} />
              }
            >
              Get started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
