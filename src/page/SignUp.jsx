import Navbar from "@/components/Navbar/Navbar";
import SignUpCard from "@/components/signupCard";

function SignUp() {
  return (
    <>
      <Navbar />

      <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10 sm:px-6">
        <SignUpCard />
      </section>
    </>
  );
}

export default SignUp;
