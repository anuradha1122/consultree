import { Link } from "@inertiajs/react";
import {
    RiFacebookFill,
    RiInstagramLine,
    RiTiktokFill,
} from "@remixicon/react";

export default function Footer() {
    return (
        <footer className="relative">
            <div className="absolute inset-0 bg-[url('/images/footer-bg.png')] bg-cover bg-center z-0"></div>

            <div className="absolute inset-0 bg-black/70 z-10"></div>

            <div
                className="px-10 py-5 grid grid-cols-1 lg:grid-cols-4 gap-4 z-20 relative text-white"
                data-aos="zoom-in"
            >
                <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-white">
                    <ul className="pl-4 space-y-4">
                        <li>
                            <Link href="/" className="hover:underline">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/About-us" className="hover:underline">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link href="/Services" className="hover:underline">
                                Services
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/Contact-us"
                                className="hover:underline"
                            >
                                Contact Us
                            </Link>
                        </li>
                    </ul>

                    <div className="flex gap-4 my-4 px-4">
                        <a
                            href=""
                            className="border-2 border-white rounded-full p-1 hover:bg-white hover:text-gray-900 transition-all ease-in-out duration-300"
                        >
                            <RiFacebookFill className="text-2xl" />
                        </a>
                        <a
                            href=""
                            className="border-2 border-white rounded-full p-1 hover:bg-white hover:text-gray-900 transition-all ease-in-out duration-300"
                        >
                            <RiInstagramLine className="text-2xl" />
                        </a>
                        <a
                            href=""
                            className="border-2 border-white rounded-full p-1 hover:bg-white hover:text-gray-900 transition-all ease-in-out duration-300"
                        >
                            <RiTiktokFill className="text-2xl" />
                        </a>
                    </div>
                </div>

                <div className="border-b-2 lg:border-b-0 lg:border-r-2 border-white px-4 col-span-2">
                    <h2 className="text-center text-2xl">Get Updates</h2>
                    <p className="text-justify">
                        Subscribe to our newsletter to receive updates and
                        special announcements
                    </p>
                    <form action="" className="my-4">
                        <div className="mb-2">
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className="border border-white bg-transparent rounded-md w-full"
                                placeholder="Email"
                            />
                        </div>
                        <div className="mb-2 flex gap-4">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                className="border border-white bg-transparent rounded-md flex-1"
                                placeholder="Name"
                            />
                            <button
                                type="submit"
                                className="bg-white p-3 rounded-md text-gray-800 hover:bg-green-700 hover:text-white border border-white transition-all ease-in-out duration-300"
                            >
                                Sign Up
                            </button>
                        </div>
                    </form>
                </div>

                <div className="flex justify-center items-center">
                    <Link href="/" className="p-4 inline-block">
                        <img
                            src="/images/logo.png"
                            alt="Logo"
                            className="bg-white w-60 rounded-2xl px-4 hover:scale-105 transition-all ease-in-out duration-700"
                        />
                    </Link>
                </div>
            </div>
            <div className="text-white md:flex justify-between items-center text-center py-4 relative z-20 md:px-20 bg-black">
                <p>
                    Copyright &copy; {new Date().getFullYear()} All rights
                    reserved to Consultree
                </p>
                <div className="space-x-10">
                    <span>Privacy Policy</span>
                    <span>Website By</span>
                </div>
            </div>
        </footer>
    );
}
