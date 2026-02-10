"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <nav className="w-full bg-gray-500 text-white shadow-md fixed top-0 left-0 z-50">
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                {/* Logo */}
                <div className="text-2xl font-bold text-blue-400">
                    <Link href="#">JDev</Link>
                </div>
                {/* My Desktop Menu */}
                <ul className="hidden md:flex space-x-6">
                    <li>
                        <Link href="/" className="hover:text-blue-400 transition">Home</Link>
                    </li>
                    <li>
                        <Link href="/about" className="hover:text-blue-400 transition">About</Link>
                    </li>
                    <li>
                        <Link href="/projects" className="hover:text-blue-400 transition">Projects</Link>
                    </li>
                    <li>
                        <Link href="/contact" className="hover:text-blue-400 transition">Contact</Link>
                    </li>
                </ul>

                {/* This Is My Mobile Menu Button */}
                <button className="md:hidden text-white focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
 
                {/* This Is My Mobile Drop Down Menu */}
                {isOpen && 
                    <ul className="md:hidden bg-gray-600 text-white flex flex-col space-y-4 px-6 py-4">
                        <li>
                            <Link href="/" className="hover:text-blue-400 transition" onClick={() => setIsOpen(false)}>Home</Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-blue-400 transition" onClick={() => setIsOpen(false)}>About</Link>
                        </li>
                        <li>
                            <Link href="/projects" className="hover:text-blue-400 transition" onClick={() => setIsOpen(false)}>Projects</Link>
                        </li>
                        <li>
                            <Link href="/contact" className="hover:text-blue-400 transition" onClick={() => setIsOpen(false)}>Contact</Link>
                        </li>
                    </ul>
                }
            </div>
        </nav>
    )
}

{/* End of Navbar */}