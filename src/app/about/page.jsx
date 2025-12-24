import Link from "next/link";
import React from "react";
import Title from "../../../public/components/Title";

const About = () => {
  return (
    <div className="">
      <Title>This is about page</Title>
      <div className="mt-4">
        <Link
          href="about/contact"
          className="btn border rounded bg-linear-60 from-sky-100 to-sky-400 px-4 py-2 border-sky-600 hover:bg-black hover:text-white cursor-pointer "
        >
          Contact{" "}
        </Link>
        <Link
          href="about/teams"
          className="btn border rounded bg-linear-60 from-sky-100 to-sky-400 px-4 py-2 border-sky-600 hover:bg-black hover:text-white cursor-pointer ml-2 "
        >
          Teams
        </Link>
      </div>
    </div>
  );
};

export default About;
