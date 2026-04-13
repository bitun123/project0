"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";

function Navbar() {
  const pathname = usePathname();

  return (
    <div>
      <header className="w-full h-16 flex items-center justify-center fixed ">
        <nav className="w-full h-full flex items-center justify-center">
          <ul className="w-full h-full flex justify-around items-center bg-gray-700 text-gray-400 text-2xl font-bold cursor-pointer ">
            <Link
              href="/"
              className={pathname === "/" ? "text-indigo-400" : ""}
            >
              <li>HOME</li>
            </Link>
            <Link
              href="/about"
              className={pathname === "/about" ? "text-indigo-400" : ""}
            >
              <li>ABOUT</li>
            </Link>
            <Link
              href="/card"
              className={pathname === "/card" ? "text-indigo-400" : ""}
            >
              <li>CARD</li>
            </Link>
          </ul>
        </nav>
      </header>
    </div>
  );
}

export default Navbar;
