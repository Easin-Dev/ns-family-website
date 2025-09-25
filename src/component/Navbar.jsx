"use client";
import React, { useState } from 'react';

const App = () => {
    // মোবাইল মেনু খোলা বা বন্ধ করার জন্য স্টেট।
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // নেভলিংক (navlink) ডেটা।
    const navLinks = [
        { title: 'Home', href: '#' },
        { title: 'About Us', href: '#' },
        { title: 'Services', href: '#' },
        { title: 'Events', href: '#' },
    ];

    return (
        <div className=" bg-gray-100 font-sans">
            <nav className="bg-white shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* বাম দিকে নাম/লোগো */}
                        <div className="flex-shrink-0 flex items-center">
                            <span className="text-2xl font-bold text-gray-800">NS Family</span>
                        </div>

                        {/* মাঝখানে নেভলিংক (ডেস্কটপের জন্য) */}
                        <div className="hidden md:flex flex-grow justify-center space-x-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.title}
                                    href={link.href}
                                    className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md font-medium transition duration-300"
                                >
                                    {link.title}
                                </a>
                            ))}
                        </div>

                        {/* ডান দিকে বাটন (ডেস্কটপের জন্য) */}
                        <div className="hidden md:flex items-center">
                            <a
                                href="#"
                                className="bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition duration-300 transform hover:scale-105"
                            >
                                Join Community
                            </a>
                        </div>

                        {/* মোবাইল মেনু বাটন */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                            >
                                <span className="sr-only">Open main menu</span>
                                {isMobileMenuOpen ? (
                                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* মোবাইল মেনু */}
                <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-white shadow-lg pb-4`}>
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.title}
                                href={link.href}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                            >
                                {link.title}
                            </a>
                        ))}
                        <a
                            href="#"
                            className="mt-4 block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-blue-700 transition duration-300"
                        >
                            Join Community
                        </a>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default App;
