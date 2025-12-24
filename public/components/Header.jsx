"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import NavLink from "./NavLink";

const Header = () => {
  const pathname = usePathname();
  console.log(pathname);
  if (pathname.startsWith("/dashboard")) {
    return <></>;
  }
  return (
    <div>
      <header className="p-4 font-bold flex justify-between  border-b border-sky-400 bg-linear-50 from-sky-50 to-sky-200">
        <Link href="/"> Dev-Story</Link>
        <nav className="space-x-3 flex flex-row">
          <NavLink href="/register"> Register</NavLink>
          <NavLink href="/login">Login</NavLink>
          <NavLink href="/register">Register</NavLink>
          <NavLink href="/tutorials"> Tutorials</NavLink>
          <NavLink href="/stories">Stories</NavLink>
          <NavLink href="/dashboard">DashBoard</NavLink>
          <NavLink href="/about">About</NavLink>
        </nav>
      </header>
    </div>
  );
};

export default Header;
