import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { events } from '../data/mockData';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaTicketAlt, FaUserTie } from 'react-icons/fa';
import { motion } from 'framer-motion';

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        // In a real app, fetch from API
        const foundEvent = events.find(e => e.id === parseInt(id));
        setEvent(foundEvent);
        window.scrollTo(0, 0);
    }, [id]);

    if (!event) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="pt-20 min-h-screen bg-gray-50 dark:bg-dark text-gray-900 dark:text-white">
            {/* Hero Banner */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-end">
                    <div className="container mx-auto px-4 pb-12">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="px-3 py-1 bg-primary text-white rounded-full text-sm font-semibold mb-4 inline-block"
                        >
                            {event.category}
                        </motion.span>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-bold text-white mb-4"
                        >
                            {event.title}
                        </motion.h1>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-wrap gap-6 text-white/90"
                        >
                            <div className="flex items-center"><FaCalendarAlt className="mr-2" /> {event.date}</div>
                            <div className="flex items-center"><FaClock className="mr-2" /> {event.time}</div>
                            <div className="flex items-center"><FaMapMarkerAlt className="mr-2" /> {event.location}</div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-12">

                    <section>
                        <h2 className="text-2xl font-bold mb-4 border-l-4 border-primary pl-4">About This Event</h2>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                            {event.description}
                            <br /><br />
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 border-l-4 border-primary pl-4">Location</h2>
                        <div className="rounded-xl overflow-hidden shadow-lg h-64 bg-gray-200">
                            {/* Mock Map */}
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                                className="grayscale hover:grayscale-0 transition-all duration-500"
                            ></iframe>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4 border-l-4 border-primary pl-4">Gallery</h2>
                        <div className="grid grid-cols-3 gap-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="rounded-lg overflow-hidden h-32">
                                    <img src={`https://picsum.photos/seed/${event.id + i}/400/300`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 cursor-pointer" alt="Event moment" />
                                </div>
                            ))}
                        </div>
                    </section>

                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 glass dark:glass-dark p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-500 dark:text-gray-400">Ticket Price</span>
                            <span className="text-3xl font-bold text-primary">${event.price}</span>
                        </div>

                        <div className="mb-8">
                            <div className="flex justify-between text-sm mb-2 text-gray-600 dark:text-gray-300">
                                <span>Available Seats</span>
                                <span>{event.availableSeats} / {event.seats}</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-primary to-accent h-2.5 rounded-full" style={{ width: `${(event.availableSeats / event.seats) * 100}%` }}></div>
                            </div>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div className="flex items-center text-gray-700 dark:text-gray-200">
                                <FaUserTie className="mr-3 text-primary" />
                                <span>Organized by <span className="font-semibold">{event.organizer}</span></span>
                            </div>
                        </div>

                        <button
                            onClick={() => {
                                if (!user) {
                                    alert("Please login to book an event!");
                                    navigate('/auth');
                                } else {
                                    navigate(`/booking/${event.id}`);
                                }
                            }}
                            className="block w-full py-4 bg-gradient-to-r from-primary to-accent text-white font-bold text-center rounded-xl shadow-lg hover:shadow-primary/40 transform hover:-translate-y-1 transition-all duration-300"
                        >
                            Book Now
                        </button>

                        <p className="text-xs text-center mt-4 text-gray-500">
                            100% Secure payment processing
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
