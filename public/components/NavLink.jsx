import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const NavLink = ({ href, children }) => {
  const pathName = usePathname();
  return (
    <div>
      <Link
        href={href}
        className={`${
          pathName.startsWith(href) && "bg-sky-300 px-4 rounded py-2"
        }`}
      >
        {children}
      </Link>
    </div>
  );
};

export default NavLink;
