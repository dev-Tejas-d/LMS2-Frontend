import LoginCard from "@/components/LoginCard";
import Navbar from "@/components/Navbar/Navbar";

function Login(){

    return(
        <>
        <Navbar/>
        <section className="flex flex-col items-center justify-center mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <LoginCard/>
        </section>
      
        </>
    )
}

export default Login;