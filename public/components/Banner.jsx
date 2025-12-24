"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();
  const handleBtn = () => {
    const password = prompt("Enter Your Password");
    if (password == "1234") {
      router.push("/dashboard");
    }
  };
  return (
    <div className="mt-4 flex flex-col items-center justify-center text-center bg-linear-50 from-sky-200 to-sky-400 py-8 px-4">
      <p className="text-lg font-medium">Welcome to Dev Story from Next.JS</p>

      <button
        onClick={handleBtn}
        className="mt-4 px-6 py-2 text-white bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-md hover:from-purple-600 hover:to-purple-700 transition-all"
      >
        Share-Story
      </button>
    </div>
  );
};

export default Banner;
