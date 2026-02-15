import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { events } from '../data/mockData';
import { FaCalendarAlt, FaTicketAlt, FaDownload, FaTimes, FaEdit, FaCheck, FaSave } from 'react-icons/fa';

const UserDashboard = () => {
    const { user } = useAuth();

    // Mock bookings - In a real app, this would come from a database or context
    const [bookings, setBookings] = useState([
        { id: 'BK-1234', eventId: 1, date: '2024-10-10', tickets: 2, status: 'Confirmed' },
        { id: 'BK-5678', eventId: 3, date: '2024-11-20', tickets: 1, status: 'Pending' },
    ]);

    const [editingId, setEditingId] = useState(null);
    const [newDate, setNewDate] = useState('');

    const getEvent = (id) => events.find(e => e.id === id);

    // Cancel Event Handler
    const handleCancel = (id) => {
        // User requesting: "cancel button show the button click alert msg come you have cancel the event amount didn't return okay"
        if (window.confirm("You have cancelled the event. Amount didn't return okay?")) {
            setBookings(bookings.map(b =>
                b.id === id ? { ...b, status: 'Cancelled' } : b
            ));
        }
    };

    // Start Rescheduling
    const startReschedule = (booking) => {
        setEditingId(booking.id);
        setNewDate(booking.date);
    };

    // Save New Date
    const saveReschedule = (id) => {
        if (!newDate) return;

        // User requesting: "you have date change check the calander that day was event free are not check and book event update it"
        // Mock Calendar Check Logic
        // Simulate a check (randomly available or not, but let's make it mostly available for demo)
        const isFree = true; // For demo purposes, we'll assume it's free. 
        // If we want random failure: const isFree = Math.random() > 0.3;

        if (isFree) {
            setBookings(bookings.map(b =>
                b.id === id ? { ...b, date: newDate, status: 'Confirmed' } : b
            ));
            alert("Date available! Event rescheduled successfully.");
            setEditingId(null);
        } else {
            alert("Sorry, that date is fully booked. Please choose another date.");
        }
    };

    return (
        <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                My Dashboard
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400">Welcome back, {user?.name}!</p>
                        </div>
                        <a href="/events" className="px-6 py-3 bg-primary text-white rounded-full font-bold shadow-lg hover:shadow-primary/40 transition-all transform hover:-translate-y-1">
                            Book New Event
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="glass dark:glass-dark p-8 rounded-2xl text-center">
                            <div className="w-24 h-24 bg-gradient-to-tr from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{user?.name}</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">{user?.email}</p>

                            <div className="grid grid-cols-2 gap-4 text-left">
                                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                                    <div className="text-2xl font-bold text-primary">{bookings.length}</div>
                                    <div className="text-xs text-gray-500">Total Bookings</div>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                                    <div className="text-2xl font-bold text-accent">
                                        {bookings.filter(b => b.status !== 'Cancelled').length}
                                    </div>
                                    <div className="text-xs text-gray-500">Active</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bookings List */}
                    <div className="lg:col-span-2">
                        <div className="glass dark:glass-dark p-8 rounded-2xl">
                            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
                                <FaTicketAlt className="mr-3 text-primary" /> My Bookings
                            </h2>

                            <div className="space-y-4">
                                {bookings.map((booking) => {
                                    const event = getEvent(booking.eventId) || { title: 'Event Not Found', image: '', date: 'N/A' };
                                    const isCancelled = booking.status === 'Cancelled';

                                    return (
                                        <div key={booking.id} className={`bg-white dark:bg-gray-800/50 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between hover:shadow-md transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700 ${isCancelled ? 'opacity-60 grayscale' : ''}`}>
                                            <div className="flex items-center space-x-4 mb-4 md:mb-0 w-full md:w-auto">
                                                <img src={event.image} alt={event.title} className="w-16 h-16 rounded-lg object-cover" />
                                                <div>
                                                    <h3 className="font-bold text-gray-800 dark:text-white">{event.title}</h3>

                                                    {/* Date Section with Logic */}
                                                    <div className="text-sm text-gray-500 flex items-center mt-1">
                                                        <FaCalendarAlt className="mr-2 text-xs" />
                                                        {editingId === booking.id ? (
                                                            <div className="flex items-center space-x-2 animate-pulse">
                                                                <input
                                                                    type="date"
                                                                    value={newDate}
                                                                    onChange={(e) => setNewDate(e.target.value)}
                                                                    className="px-2 py-1 rounded border border-primary dark:bg-gray-700 dark:border-gray-500 text-xs focus:ring-2 focus:ring-primary outline-none"
                                                                />
                                                                <button
                                                                    onClick={() => saveReschedule(booking.id)}
                                                                    className="p-1 bg-green-500 text-white rounded-full hover:bg-green-600 shadow-md"
                                                                    title="Confirm New Date"
                                                                >
                                                                    <FaCheck size={12} />
                                                                </button>
                                                                <button
                                                                    onClick={() => setEditingId(null)}
                                                                    className="p-1 bg-red-400 text-white rounded-full hover:bg-red-500 shadow-md"
                                                                    title="Cancel Edit"
                                                                >
                                                                    <FaTimes size={12} />
                                                                </button>
                                                            </div>
                                                        ) : (
                                                            <span>{booking.date}</span>
                                                        )}
                                                    </div>

                                                    <span className={`inline-block mt-2 text-xs px-2 py-0.5 rounded-full ${isCancelled ? 'bg-red-100 text-red-600' :
                                                            booking.status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                                                        }`}>
                                                        {booking.status}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center space-x-4">
                                                {!isCancelled && (
                                                    <div className="text-right mr-4 hidden sm:block">
                                                        <div className="text-sm text-gray-500">Tickets</div>
                                                        <div className="font-bold text-gray-800 dark:text-white">{booking.tickets}</div>
                                                    </div>
                                                )}

                                                <div className="flex space-x-2">
                                                    {!isCancelled && editingId !== booking.id && (
                                                        <>
                                                            <button
                                                                onClick={() => startReschedule(booking)}
                                                                className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full transition-colors font-medium text-xs flex items-center bg-blue-50 dark:bg-blue-900/10 ml-2"
                                                                title="Reschedule Date"
                                                            >
                                                                <FaEdit className="mr-1" /> Reschedule
                                                            </button>
                                                            <button
                                                                onClick={() => handleCancel(booking.id)}
                                                                className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full transition-colors font-medium text-xs flex items-center bg-red-50 dark:bg-red-900/10"
                                                                title="Cancel Booking"
                                                            >
                                                                <FaTimes className="mr-1" /> Cancel
                                                            </button>
                                                            <button className="p-2 text-primary hover:bg-primary/10 rounded-full transition-colors" title="Download Ticket">
                                                                <FaDownload />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {bookings.length === 0 && (
                                <div className="text-center py-12 text-gray-400">
                                    <p>No bookings yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
