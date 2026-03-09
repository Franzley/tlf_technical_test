import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div className="flex justify-center align-center flex-col text-center gap-5" >
      <h1 className="text-5xl font-bold">
        Franzley Proficiency Test
      </h1>
      <p className="text-xl mt-2">Home Page</p>
      <div className="flex justify-center items-center">
        <Link
          to="/product/"
          className="bg-black text-white px-6 py-3 "
        >
          Link to Product Page
        </Link>
      </div>
    </div>
  )
}
