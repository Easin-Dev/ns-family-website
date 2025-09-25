"use client";
import React, { useState, useEffect } from 'react';

// এটি শুধুমাত্র হিরো সেকশনের জন্য তৈরি করা প্রধান কম্পোনেন্ট।
const App = () => {
    // স্লাইডার এর বর্তমান স্লাইড ট্র্যাক করার জন্য স্টেট।
    const [currentSlide, setCurrentSlide] = useState(0);
    // বর্তমান সময় ট্র্যাক করার জন্য স্টেট।
    const [currentTime, setCurrentTime] = useState(new Date());

    // স্লাইডার এর ডেটা (ছবি)।
    const sliderImages = [
        { url: 'https://placehold.co/1200x800/87CEEB/ffffff?text=Fance+Community' },
        { url: 'https://placehold.co/1200x800/FFA500/ffffff?text=United+We+Stand' },
        { url: 'https://placehold.co/1200x800/90EE90/ffffff?text=Serving+the+Community' },
    ];

    // টাইমলাইন বারের জন্য টেক্সট।
    const timelineText = "Fance Family কমিউনিটি থেকে সবাইকে স্বাগতম! আমাদের নতুন কার্যক্রম ও ইভেন্ট সম্পর্কে জানতে সঙ্গে থাকুন। এখানে আপনি মাদ্রাসার ভাইদের সাথে সংযোগ স্থাপন করতে পারবেন।";

    // প্রতি 5 সেকেন্ড পর পর স্লাইড পরিবর্তন করার জন্য useEffect হুক।
    useEffect(() => {
        const slideInterval = setInterval(() => {
            setCurrentSlide((prevSlide) => (prevSlide + 1) % sliderImages.length);
        }, 5000);
        return () => clearInterval(slideInterval);
    }, []);

    // প্রতি সেকেন্ডে বর্তমান সময় আপডেট করার জন্য useEffect হুক।
    useEffect(() => {
        const timeInterval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timeInterval);
    }, []);

    // সময়কে ফরম্যাট করার জন্য একটি সহায়ক ফাংশন।
    const formatTime = (date) => {
        return date.toLocaleTimeString('bn-BD', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-6 lg:p-8">
            {/* --- হিরো সেকশন শুরু --- */}
            <section className="container mx-auto">
                {/* টাইমলাইন বার */}
                <div className="bg-blue-600 text-white p-2 rounded-xl mb-6 shadow-md flex items-center overflow-hidden">
                    {/* বাম দিকের সময় */}
                    <div className="flex-shrink-0 font-bold text-sm sm:text-base mr-4 pl-2">
                        {formatTime(currentTime)}
                    </div>
                    {/* ডান দিকের স্ক্রলিং টেক্সট */}
                    <div className="flex-grow overflow-hidden relative h-6">
                        <div className="absolute whitespace-nowrap animate-marqueeRightToLeft">
                            <span className="text-sm sm:text-base">{timelineText}</span>
                        </div>
                    </div>
                </div>

                {/* হিরো কন্টেন্ট */}
                <div className="bg-white rounded-xl shadow-lg p-6 md:grid md:grid-cols-3 md:gap-8">
                    {/* বাম দিকের স্লাইডার (2/3 অংশ) */}
                    <div className="md:col-span-2 relative h-96 overflow-hidden rounded-xl">
                        {sliderImages.map((slide, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 w-full h-full transform transition-all duration-1000 ease-in-out ${index === currentSlide ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
                                    }`}
                            >
                                <img src={slide.url} alt={`Slide ${index + 1}`} className="w-full h-full object-cover rounded-xl" />
                            </div>
                        ))}
                    </div>

                    {/* ডান দিকের প্রোফাইল সেকশন (1/3 অংশ) */}
                    <div className="md:col-span-1 mt-8 md:mt-0 p-6 bg-gray-50 rounded-xl shadow-inner flex flex-col items-center text-center">
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-600">
                            <img
                                src="https://placehold.co/300x300/F5F5F5/87CEEB?text=Main+Head"
                                alt="Community Head"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h2 className="mt-4 text-2xl font-bold text-gray-800">মেইন হেড</h2>
                        <p className="text-blue-600 font-semibold">প্রতিষ্ঠাতা, Fance Family</p>
                        <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                            এই কমিউনিটির স্বপ্নদ্রষ্টা এবং প্রধান। তার দৃঢ় নেতৃত্ব এবং অনুপ্রেরণায় আমরা সবাই একত্রিত হয়েছি।
                        </p>
                        <a
                            href="#"
                            className="mt-6 inline-block bg-gray-800 text-white px-6 py-2 rounded-full font-semibold hover:bg-gray-900 transition duration-300"
                        >
                            আরো জানুন
                        </a>
                    </div>
                </div>
            </section>
            {/* --- হিরো সেকশন শেষ --- */}
            {/* Tailwind CSS keyframes */}
            <style jsx="true">{`
                @keyframes marqueeRightToLeft {
                    0% {
                        transform: translateX(100%);
                    }
                    100% {
                        transform: translateX(-100%);
                    }
                }
                .animate-marqueeRightToLeft {
                    animation: marqueeRightToLeft 15s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default App;
