// depends
import { useState, useEffect } from "react";
import { Link } from "react-router";

// classes 
import LinkData from "../../../Models/LinkData";

// assets 
import logo from '../../../assets/img/audio-contractors-new-logo-with-llc-no-tag-line.svg'


export default function Nav() {
    const [isOpen, setIsOpen] = useState(false);

        const navLinks = [
            new LinkData('navlink_projects','Projects', '/projects'),
            new LinkData('navlink_service','Services', '/services'),
            new LinkData('navlink_brands','Brands', '/brands'),
            new LinkData('navlink_contact','Contact', '/contact'),
            // new LinkData('navlink_careers','Careers', '/careers')
        ];

    // Prevent background page scrolling while the modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <nav 
            className="sticky top-0 z-50 p-4 bg-[rgba(15, 17, 21, 0.75)] shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-75 border-b border-white/20"
        >
            {/* Top Bar */}
            <div className="p-2 lg:p-8">
                
                <div className="flex items-center justify-between h-4">
                    
                    <Link to='/'>
                        <img src={logo} className="h-12 w-56 md:w-75 lg:w-125 object-contain object-center hover:object-fill transition-all duration-300 ease-in-out hover:scale-105" />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((item) => (
                            <Link 
                                key={item.key} 
                                to={item.url}
                                className="font-bold text-xl transition-discrete transition duration-300 text-white hover:scale-105 hover:bg-linear-to-tr from-primary-blue-700 to-indigo-500 bg-clip-text hover:text-transparent text-shadow-black/50 text-shadow-xs"
                            >{item.display}</Link>
                        ))}
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setIsOpen(true)}
                        aria-expanded={isOpen}
                        aria-label="Open navigation menu"
                        className="md:hidden p-2 rounded-md text-white hover:bg-primary-blue-600 duration-300 ease-in-out focus:outline-none"
                    >
                        <svg
                            className="h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>

            <div
                aria-hidden={!isOpen}
                className={`fixed inset-0 z-50 w-screen h-dvh flex flex-col justify-between p-6 md:hidden transition-all duration-300 bg-black shadow-2xl shadow-white/10 ${
                    isOpen
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 -translate-y-4 pointer-events-none'
                }`}
            >
            
            {/* Full-Viewport Mobile Modal */}
            {isOpen && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        className="fixed inset-0 z-50 w-screen h-dvh flex flex-col justify-between p-6 md:hidden bg-blue-200"
                    >
                        {/* Modal Header with Close Button */}
                        
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close navigation menu"
                            className="p-4 max-w-min self-end rounded-md text-black/80 hover:bg-black/80 hover:text-white duration-300 focus:outline-none ease-in-out"
                        >
                            <svg
                                className="h-7 w-7"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>

                        {/* Centered Full-Screen Links */}
                        <ul className="flex flex-col items-center justify-center space-y-8 my-auto">
                            {navLinks.map((item) => (
                                <li 
                                    key={item.key}
                                    className="transition-discrete transition duration-200 hover:scale-105 hover:underline text-shadow-black/50 text-shadow-xs bg-linear-to-tr from-primary-blue-500 to-indigo-500 bg-clip-text text-transparent"
                                >
                                    <Link 
                                        key={item.key} 
                                        to={item.url}
                                        onClick={() => setIsOpen(false)}
                                        className="font-bold text-2xl "
                                    >{item.display}</Link>
                                </li>
                            ))}
                        </ul>

                    </div>
                )}
            </div>
        </nav>
    );
}
