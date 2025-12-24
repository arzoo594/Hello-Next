"use client";
import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex bg-linear-60 from-sky-300 to-sky-600">
      <div className="flex-[2] flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-8">{children}</div>
      </div>

      <div className="hidden lg:flex flex-1 items-center justify-center text-white p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-3">Dev Story</h1>
          <p className="opacity-90">
            Welcome to the Authentication Page. Login or Register to continue.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
