"use client";
import React from 'react';

// এটি ইভেন্টস সেকশনের জন্য তৈরি করা প্রধান কম্পোনেন্ট।
const App = () => {
    // ইভেন্টের ডেটা (হার্ডকোডেড)। ভবিষ্যতে এটি API থেকে লোড করা যেতে পারে।
    const events = [
        {
            id: 1,
            title: 'কুইজ প্রতিযোগিতা: ইসলামিক জ্ঞান',
            date: '24',
            month: 'June',
            description: 'মাদ্রাসা শিক্ষার্থীদের জন্য একটি আকর্ষণীয় ইসলামিক কুইজ প্রতিযোগিতা।',
            status: 'upcoming'
        },
        {
            id: 2,
            title: 'বার্ষিক ক্রীড়া ও সাংস্কৃতিক অনুষ্ঠান',
            date: '30',
            month: 'Nov',
            description: 'বার্ষিক সাংস্কৃতিক অনুষ্ঠান এবং বিভিন্ন ক্রীড়া প্রতিযোগিতার আয়োজন।',
            status: 'upcoming'
        },
        {
            id: 3,
            title: 'বৃক্ষরোপণ অভিযান',
            date: '15',
            month: 'Aug',
            description: 'কমিউনিটির পরিবেশ উন্নত করতে একটি বৃক্ষরোপণ কর্মসূচি।',
            status: 'past'
        },
        {
            id: 4,
            title: 'রমজানের প্রস্তুতি সভা',
            date: '10',
            month: 'Mar',
            description: 'রমজান মাসকে স্বাগত জানাতে আলোচনা ও প্রস্তুতিমূলক সভা।',
            status: 'past'
        },
    ];

    const upcomingEvents = events.filter(event => event.status === 'upcoming');
    const pastEvents = events.filter(event => event.status === 'past');

    const EventCard = ({ event, color }) => (
        <div className="flex bg-white rounded-lg shadow-lg overflow-hidden my-4">
            <div className={`flex-shrink-0 w-32 ${color} text-white flex flex-col items-center justify-center p-4`}>
                <span className="text-4xl font-bold">{event.date}</span>
                <span className="text-xl font-semibold">{event.month}</span>
            </div>
            <div className="flex-grow p-6">
                <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
                <p className="mt-2 text-gray-700 leading-relaxed">
                    {event.description}
                </p>
                <button className="mt-4 text-blue-600 font-semibold hover:underline">
                    View Details
                </button>
            </div>
        </div>
    );

    return (
        <div className=" bg-gray-100 font-sans p-4 sm:p-6 lg:p-8">
            <section className="w-full px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
                    আসন্ন ইভেন্টসমূহ
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {upcomingEvents.length > 0 ? (
                        upcomingEvents.map(event => (
                            <EventCard key={event.id} event={event} color="bg-gray-800" />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500">কোনো আসন্ন ইভেন্ট নেই।</p>
                    )}
                </div>
            </section>

            <section className="mt-12 w-full px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
                    অতীতের ইভেন্টসমূহ
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {pastEvents.length > 0 ? (
                        pastEvents.map(event => (
                            <EventCard key={event.id} event={event} color="bg-pink-600" />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500">কোনো অতীতের ইভেন্ট নেই।</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default App;
