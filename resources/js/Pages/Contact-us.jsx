import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function ContactUs() {
    return (
        <>
            <Head title="Contact Us" />
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col"></div>
                <Footer />
            </div>
        </>
    );
}
