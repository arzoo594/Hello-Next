"use client"; // এটি মাস্ট!
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Hero = () => {
  const textRef = useRef(null);

  useEffect(() => {
    // পেজ লোড হওয়ার পর অ্যানিমেশন শুরু হবে
    gsap.from(textRef.current, {
      y: 50, // ৫০ পিক্সেল নিচ থেকে উপরে উঠবে
      opacity: 0, // অদৃশ্য থেকে দৃশ্যমান হবে
      duration: 3, // সময় নিবে ১.৫ সেকেন্ড
      ease: "power3.out", // এনিমেশনটা দেখতে খুব স্মুথ হবে
    });
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <h1 ref={textRef} className="text-5xl text-white font-bold">
        Welcome to Next.js with GSAP!
      </h1>
    </div>
  );
};

export default Hero;
