import { Link } from "react-router-dom";
import { Eye, GraduationCap, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

function SignUpCard() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [gender, setGender] = useState("");
  const [ph, setPh] = useState("");

  const handleSignUp = async (details) => {
    details.ph = Number(details.ph);
    console.log(details);
    try {
      const signUp = await fetch("http://localhost:3000/api/users/register", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: details.name,
          email: details.email,
          password: details.pass,
          gender: details.gender,
          phone: details.ph,
        }),
      });
      const signUpRes = await signUp.json();
      console.log(signUpRes);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full max-w-5xl overflow-hidden rounded-2xl border bg-card shadow-xl grid lg:grid-cols-2">
      {/* Left Section */}
      <div className="hidden lg:flex flex-col justify-between bg-primary p-10 text-primary-foreground">
        <div className="flex items-center gap-2">
          <GraduationCap size={32} />
          <span className="text-2xl font-bold">LearnHub</span>
        </div>

        <div className="space-y-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10">
            <BookOpen size={30} />
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold leading-tight">
              Start learning.
              <br />
              Start growing.
            </h1>

            <p className="text-primary-foreground/75 leading-relaxed">
              Join a community of learners and discover courses designed to help
              you build skills and achieve your goals.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {[
              "Learn from industry experts",
              "Access courses anytime, anywhere",
              "Track your learning progress",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-primary-foreground/60">
          © 2026 LearnHub. All rights reserved.
        </p>
      </div>

      {/* Right Section */}
      <div className="p-6 sm:p-10 lg:p-12">
        <div className="mb-8 space-y-2">
          <div className="flex items-center gap-2 lg:hidden mb-6">
            <GraduationCap className="text-primary" size={28} />
            <span className="text-xl font-bold">LearnHub</span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight">
            Create an account
          </h2>

          <p className="text-sm text-muted-foreground">
            Fill in your details to get started with LearnHub.
          </p>
        </div>

        <div className="space-y-5">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              onChange={(e) => setName(e.target.value)}
              id="name"
              placeholder="John Doe"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              onChange={(e) => setEmail(e.target.value)}
              id="email"
              placeholder="john@example.com"
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                placeholder="Create a password"
                className="pr-10"
                onChange={(e) => setPass(e.target.value)}
              />
              <Eye
                size={18}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>

          {/* Gender & Phone */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                defaultValue=""
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone number</Label>
              <Input
                onChange={(e) => setPh(e.target.value)}
                id="phone"
                type="tel"
                placeholder="+91 98765..."
              />
            </div>
          </div>

          {/* Submit */}
          <Button
            className="w-full h-11 text-base"
            onClick={() => handleSignUp({ name, email, pass, gender, ph })}
          >
            Create account
          </Button>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUpCard;
