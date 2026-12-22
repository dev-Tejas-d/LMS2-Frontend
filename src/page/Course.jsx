import Navbar from "@/components/Navbar/Navbar";
import { useParams } from "react-router-dom";

function Course() {
  const { id } = useParams();
  return (
    <>
      <Navbar />
      <h1>Hello World {id}</h1>
    </>
  );
}

export default Course;
