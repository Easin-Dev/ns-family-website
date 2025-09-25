"use client";
import React from 'react';

// এটি About সেকশনের জন্য তৈরি করা প্রধান কম্পোনেন্ট।
const App = () => {
    return (
        <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-6 lg:p-8 flex items-center justify-center">
            <section className="container mx-auto p-8 md:p-12 lg:p-16 bg-white rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">আমাদের সম্পর্কে</h2>
                <div className="text-center text-gray-600 space-y-4">
                    <p className="leading-relaxed">
                        এই ওয়েবসাইটটি **Fance Family** কমিউনিটির জন্য তৈরি করা হয়েছে। এর মূল উদ্দেশ্য হলো মাদ্রাসার প্রাক্তন ও বর্তমান শিক্ষার্থীদের মধ্যে একটি শক্তিশালী বন্ধন তৈরি করা। আমাদের এই প্ল্যাটফর্মটি সবাইকে একত্রিত করবে, যেখানে শিক্ষার্থীরা তাদের অভিজ্ঞতার গল্প শেয়ার করতে পারবে এবং একে অপরের পাশে দাঁড়াতে পারবে।
                    </p>
                    <p className="leading-relaxed">
                        আমরা বিশ্বাস করি যে একটি সুসংগঠিত কমিউনিটি একে অপরের জন্য অনেক সুযোগ তৈরি করতে পারে। এই ওয়েবসাইটটি সেই সুযোগগুলোকে বাস্তবায়ন করার একটি মাধ্যম। এখানে সবাই তাদের পেশাগত বিবরণ, ব্যাচ ও অন্যান্য গুরুত্বপূর্ণ তথ্য শেয়ার করতে পারবে, যা ভবিষ্যতে নেটওয়ার্কিং ও সহযোগিতার পথ খুলে দেবে।
                    </p>
                    <p className="leading-relaxed">
                        আমাদের লক্ষ্য হলো মাদ্রাসার সকল সদস্যকে একটি ডিজিটাল প্ল্যাটফর্মে আনা, যেখানে তারা সহজেই একে অপরের সাথে যুক্ত থাকতে পারবে, ইভেন্টের খবর জানতে পারবে এবং নিজেদের কমিউনিটির উন্নয়নে অবদান রাখতে পারবে।
                    </p>
                </div>
            </section>
        </div>
    );
};

export default App;
