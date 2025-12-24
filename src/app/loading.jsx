"use client";
import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-200 border-t-orange-500 rounded-full animate-spin"></div>
      </div>

      <div className="flex flex-col items-center">
        <h2 className="text-xl font-semibold text-gray-700 animate-pulse">
          Loading...
        </h2>
        <p className="text-gray-500 text-sm">
          অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করুন।
        </p>
      </div>

      <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mt-4">
        <div className="bg-orange-500 h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite]"></div>
      </div>

      <style jsx>{`
        @keyframes loading {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  );
};

export default Loading;
