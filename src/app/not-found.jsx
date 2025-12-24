import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <h1 className="text-9xl font-extrabold text-gray-200 tracking-widest">
        404
      </h1>

      <div className="bg-[#FF6A3D] px-2 text-sm rounded rotate-12 absolute">
        Page Not Found
      </div>

      <div className="mt-5">
        <h3 className="text-2xl font-semibold md:text-3xl text-gray-800">
          Oops! Globally Not Found Page...
        </h3>
        <p className="mt-4 text-gray-500">
          দুঃখিত, আপনি যে পেজটি খুঁজছেন তা আমাদের কাছে নেই।
        </p>
      </div>

      <div className="mt-8">
        <Link
          href="/"
          className="relative inline-block text-sm font-medium text-[#FF6A3D] group active:text-orange-500 focus:outline-none focus:ring"
        >
          <span className="absolute inset-0 transition-transform translate-x-0.5 translate-y-0.5 bg-[#FF6A3D] group-hover:translate-y-0 group-hover:translate-x-0"></span>

          <span className="relative block px-8 py-3 bg-[#1A2238] border border-current text-white">
            Go To Home
          </span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
