import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaMapMarkerAlt, FaCalendarAlt, FaTag } from 'react-icons/fa';

const EventCard = ({ event }) => {
    const { user } = useAuth();
    const navigate = useNavigate();
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="glass dark:glass-dark rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 transition-all duration-300 group"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary shadow-md">
                    {event.category}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                    <span className="text-white font-medium">View Details</span>
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white line-clamp-1 group-hover:text-primary transition-colors">
                    {event.title}
                </h3>

                <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <FaCalendarAlt className="mr-2 text-primary" />
                        <span>{event.date} • {event.time}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <FaMapMarkerAlt className="mr-2 text-accent" />
                        <span className="line-clamp-1">{event.location}</span>
                    </div>
                </div>

                <div className="text-lg font-bold text-gray-900 dark:text-white">
                    ${event.price}
                </div>
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        if (!user) {
                            alert("Please login to book an event!");
                            navigate('/auth');
                        } else {
                            navigate(`/booking/${event.id}`);
                        }
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all duration-200"
                >
                    Book Now
                </button>
            </div>
        </motion.div>
    );
};

export default EventCard;
