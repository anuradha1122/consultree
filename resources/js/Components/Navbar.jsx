import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { url } = usePage();

    const navButtons = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/About-us" },
        { name: "Services", path: "/Services" },
        { name: "Contact Us", path: "/Contact-us" },
    ];

    return (
        <nav
            className={`bg-white shadow-lg mt-5 max-w-7xl w-full border mx-auto ${
                isOpen ? "rounded-t-lg rounded-none" : "rounded-full"
            }`}
            data-aos="fade-down"
        >
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link href="/" className="">
                            <img
                                src="/images/logo.png"
                                alt="Logo"
                                className="w-40 hover:scale-110 transition-all ease-in-out duration-700"
                            />
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {navButtons.map((button, index) => {
                            const isActive = url === button.path;

                            return (
                                <Link
                                    key={index}
                                    href={button.path}
                                    className={`font-bold rounded-lg px-4 py-2 transition-all ease-in-out duration-700 
                                        ${
                                            isActive
                                                ? "bg-primary-hover text-white"
                                                : "text-primary-dark hover:bg-primary-hover hover:text-white"
                                        }
                                    `}
                                >
                                    {button.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            type="button"
                            className="text-primary-dark hover:text-primary"
                        >
                            <svg
                                className="h-6 w-6"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isOpen ? (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                ) : (
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden px-2 pt-2 pb-3 space-y-1 bg-white border-t absolute w-full shadow-md rounded-md z-20">
                    {navButtons.map((button, index) => (
                        <Link
                            key={index}
                            href={button.path}
                            className="block font-bold text-primary-dark hover:bg-primary-hover rounded-md px-3 py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            {button.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
