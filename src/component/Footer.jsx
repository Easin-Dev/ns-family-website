"use client";
import React from 'react';

// এটি ফুটার সেকশনের জন্য তৈরি করা প্রধান কম্পোনেন্ট।
const App = () => {
    return (
        <footer className="bg-gray-800 text-white font-sans py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
                    {/* লোগো ও বর্ণনা */}
                    <div className="md:col-span-2">
                        <h3 className="text-2xl font-bold mb-4 text-blue-400">Fance Family</h3>
                        <p className="text-gray-400 leading-relaxed">
                            একটি শক্তিশালী কমিউনিটি, যেখানে মাদ্রাসার প্রাক্তন ও বর্তমান শিক্ষার্থীরা একত্রিত হয়।
                        </p>
                    </div>

                    {/* কুইক লিংক */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 border-b-2 border-blue-400 inline-block">কুইক লিংকস</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">হোম</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">আমাদের সম্পর্কে</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">ইভেন্টস</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">কমিউনিটি</a></li>
                        </ul>
                    </div>

                    {/* যোগাযোগের তথ্য */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 border-b-2 border-blue-400 inline-block">যোগাযোগ</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li>ইমেইল: info@fancefamily.com</li>
                            <li>ফোন: +880 123456789</li>
                            <li>ঠিকানা: রাজশাহী, বাংলাদেশ</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 text-center text-gray-500 border-t border-gray-700 pt-8">
                    &copy; 2024 Fance Family. সর্বস্বত্ব সংরক্ষিত।
                </div>
            </div>
        </footer>
    );
};

export default App;
