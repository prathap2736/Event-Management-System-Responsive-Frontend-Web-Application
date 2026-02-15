import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { events, testimonials } from '../data/mockData';
import EventCard from '../components/EventCard';
import {
    FaSearch, FaFilter, FaSortAmountDown, FaCalendarAlt, FaMapMarkerAlt,
    FaUsers, FaMoneyBillWave, FaRing, FaBirthdayCake, FaBuilding,
    FaGraduationCap, FaMusic, FaTrophy, FaCheck, FaStar, FaQuoteLeft,
    FaCamera, FaUtensils, FaMicrophone, FaPalette
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Events = () => {
    // --- State Management ---
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        category: 'All',
        budget: 'All',
        location: 'All',
        date: '',
        guests: 'All'
    });
    const [sortOption, setSortOption] = useState('popular');
    const [filteredEvents, setFilteredEvents] = useState(events);
    const [customization, setCustomization] = useState({
        theme: false,
        catering: false,
        photography: false,
        music: false,
        guests: false,
        decoration: false,
        invitation: false
    });
    const [activeGalleryFilter, setActiveGalleryFilter] = useState('All');
    const [currentReview, setCurrentReview] = useState(0);

    // --- Filtering Logic ---
    useEffect(() => {
        let result = [...events];

        // Search
        if (searchTerm) {
            result = result.filter(e =>
                e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                e.location.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Category Filter
        if (filters.category !== 'All') {
            result = result.filter(e => e.category === filters.category);
        }

        // Budget Filter
        if (filters.budget !== 'All') {
            if (filters.budget === 'low') result = result.filter(e => e.price < 100);
            if (filters.budget === 'medium') result = result.filter(e => e.price >= 100 && e.price <= 200);
            if (filters.budget === 'high') result = result.filter(e => e.price > 200);
        }

        // Guest Count Filter (Mock logic)
        if (filters.guests !== 'All') {
            const guestCount = parseInt(filters.guests);
            result = result.filter(e => (e.guests || 100) >= guestCount);
        }

        // Sorting
        if (sortOption === 'price-low') result.sort((a, b) => a.price - b.price);
        if (sortOption === 'price-high') result.sort((a, b) => b.price - a.price);
        // 'popular' and 'rated' would rely on fields not fully in mock data, keeping default order for now

        setFilteredEvents(result);
    }, [searchTerm, filters, sortOption]);

    // --- Data ---
    const eventCategories = [
        { icon: FaRing, title: "Wedding Events", desc: "Complete wedding planning with decoration, catering, stage setup, and photography.", items: ["Traditional Wedding", "Destination Wedding", "Reception Ceremony", "Engagement Function"], color: "text-pink-500", bg: "bg-pink-100 dark:bg-pink-900/20" },
        { icon: FaBirthdayCake, title: "Birthday Events", desc: "Theme-based birthday celebrations for all age groups.", items: ["Kids Theme Party", "Surprise Party", "1st Birthday Celebration", "Milestone Birthday"], color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/20" },
        { icon: FaBuilding, title: "Corporate Events", desc: "Professional event management for businesses.", items: ["Conferences", "Product Launch", "Annual Meetings", "Team Building"], color: "text-gray-600", bg: "bg-gray-100 dark:bg-gray-700/20" },
        { icon: FaGraduationCap, title: "Educational Events", desc: "School and college event planning.", items: ["Annual Day", "Cultural Fest", "Graduation Ceremony", "Sports Day"], color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-900/20" },
        { icon: FaMusic, title: "Entertainment", desc: "Live events and performances.", items: ["Music Concerts", "DJ Nights", "Celebrity Events", "Fashion Shows"], color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/20" },
        { icon: FaTrophy, title: "Sports Events", desc: "Complete tournament management.", items: ["Cricket Tournament", "Football League", "Marathon", "Indoor Sports"], color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/20" }
    ];

    const packages = [
        { name: "Basic Package", price: "₹25,000", features: ["Venue Setup", "Basic Decoration", "Sound System", "Event Coordinator"], highlighted: false },
        { name: "Standard Package", price: "₹75,000", features: ["Premium Decoration", "Catering", "Photography", "Lighting Setup", "Guest Management"], highlighted: true },
        { name: "Premium Package", price: "₹2,00,000", features: ["Luxury Venue", "Full Catering", "Theme Decoration", "Cinematic Videography", "Entertainment Shows", "Dedicated Manager"], highlighted: false }
    ];

    const galleryImages = [
        { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800", cat: "Wedding" },
        { src: "https://images.unsplash.com/photo-1530103862676-de3c9fa59cd7?auto=format&fit=crop&q=80&w=800", cat: "Birthday" },
        { src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800", cat: "Corporate" },
        { src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800", cat: "Stage" },
        { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800", cat: "Wedding" },
        { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc6?auto=format&fit=crop&q=80&w=800", cat: "Birthday" }
    ];

    const handleCustomizationToggle = (key) => {
        setCustomization(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const nextReview = () => setCurrentReview((prev) => (prev + 1) % testimonials.length);
    const prevReview = () => setCurrentReview((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <div className="pt-20 min-h-screen bg-gray-50 dark:bg-dark text-gray-900 dark:text-white transition-colors duration-300">

            {/* 1. Header Section */}
            <div className="bg-primary/5 dark:bg-primary/10 py-16 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
                    >
                        Explore World-Class Events
                    </motion.h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Find, plan, and book the perfect event. From intimate gatherings to grand celebrations.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 pb-20 space-y-24">

                {/* 2. Professional Filtering Options */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="relative col-span-1 md:col-span-2 lg:col-span-4">
                            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by event name, location..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none focus:ring-2 focus:ring-primary transition-all dark:text-white"
                            />
                        </div>

                        {/* Filters */}
                        <div className="relative">
                            <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
                            <select
                                value={filters.category}
                                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="All">All Categories</option>
                                <option value="Technology">Technology</option>
                                <option value="Music">Music</option>
                                <option value="Business">Business</option>
                                <option value="Art">Art</option>
                            </select>
                        </div>

                        <div className="relative">
                            <FaMoneyBillWave className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500" />
                            <select
                                value={filters.budget}
                                onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="All">Any Budget</option>
                                <option value="low">Under $100</option>
                                <option value="medium">$100 - $200</option>
                                <option value="high">Over $200</option>
                            </select>
                        </div>

                        <div className="relative">
                            <FaUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" />
                            <select
                                value={filters.guests}
                                onChange={(e) => setFilters({ ...filters, guests: e.target.value })}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="All">Any Capacity</option>
                                <option value="100">100+ Guests</option>
                                <option value="500">500+ Guests</option>
                            </select>
                        </div>

                        <div className="relative">
                            <FaSortAmountDown className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border-none focus:ring-2 focus:ring-primary appearance-none cursor-pointer"
                            >
                                <option value="popular">Most Popular</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* 3. Event Categories Section */}
                <section>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Event Categories</h2>
                        <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {eventCategories.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
                            >
                                <div className={`w-16 h-16 ${cat.bg} rounded-2xl flex items-center justify-center mb-6`}>
                                    <cat.icon size={30} className={cat.color} />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{cat.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{cat.desc}</p>
                                <ul className="space-y-2">
                                    {cat.items.map((item, i) => (
                                        <li key={i} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                                            <span className={`w-2 h-2 rounded-full mr-2 ${cat.bg.replace('/20', '')}`}></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 4. Featured Event Packages */}
                <section>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Featured Event Packages</h2>
                        <p className="text-gray-500">Select the perfect package for your needs</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-end">
                        {packages.map((pkg, idx) => (
                            <div
                                key={idx}
                                className={`relative rounded-2xl p-8 ${pkg.highlighted
                                    ? 'bg-gradient-to-br from-primary to-accent text-white shadow-2xl transform scale-105 z-10'
                                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg'}`}
                            >
                                {pkg.highlighted && (
                                    <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-bl-lg uppercase">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className={`text-xl font-bold mb-2 ${!pkg.highlighted && 'text-gray-900 dark:text-white'}`}>{pkg.name}</h3>
                                <div className={`text-3xl font-bold mb-6 ${!pkg.highlighted && 'text-primary'}`}>{pkg.price}<span className="text-sm font-normal opacity-70"> / event</span></div>
                                <ul className="space-y-4 mb-8">
                                    {pkg.features.map((feat, i) => (
                                        <li key={i} className="flex items-center text-sm">
                                            <FaCheck className={`mr-3 ${pkg.highlighted ? 'text-white' : 'text-green-500'}`} />
                                            <span className={!pkg.highlighted ? 'text-gray-600 dark:text-gray-300' : ''}>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className={`w-full py-3 rounded-full font-bold transition-all ${pkg.highlighted
                                    ? 'bg-white text-primary hover:bg-gray-100'
                                    : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'}`}>
                                    Select Plan
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 5. Event Customization */}
                <section className="bg-white dark:bg-gray-800 rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 dark:border-gray-700">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-4">Customize Your Event</h2>
                        <p className="text-gray-500">Tailor every detail to your preference</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { id: 'theme', label: 'Choose Theme', icon: FaPalette },
                            { id: 'catering', label: 'Select Catering Menu', icon: FaUtensils },
                            { id: 'photography', label: 'Add Photography', icon: FaCamera },
                            { id: 'music', label: 'Add DJ & Lighting', icon: FaMusic },
                            { id: 'guests', label: 'Guest Management', icon: FaUsers },
                            { id: 'decoration', label: 'Use Premium Decoration', icon: FaStar },
                        ].map((opt) => (
                            <div
                                key={opt.id}
                                onClick={() => handleCustomizationToggle(opt.id)}
                                className={`cursor-pointer p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${customization[opt.id]
                                    ? 'border-primary bg-primary/5'
                                    : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'}`}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className={`p-2 rounded-lg ${customization[opt.id] ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-500'}`}>
                                        <opt.icon />
                                    </div>
                                    <span className="font-medium">{opt.label}</span>
                                </div>
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${customization[opt.id] ? 'bg-primary border-primary' : 'border-gray-300'}`}>
                                    {customization[opt.id] && <FaCheck className="text-white text-xs" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 6. Upcoming Events (Filtered List) */}
                <section>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Upcoming Events</h2>
                    </div>
                    {filteredEvents.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"> // Updated grid columns
                            {filteredEvents.map((event) => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl">
                            <FaSearch className="text-6xl text-gray-300 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-500">No events found</h3>
                        </div>
                    )}
                </section>

                {/* 7. Event Gallery */}
                <section>
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-6">Event Gallery</h2>
                        <div className="flex flex-wrap justify-center gap-2">
                            {['All', 'Wedding', 'Birthday', 'Corporate', 'Stage'].map(filter => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveGalleryFilter(filter)}
                                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeGalleryFilter === filter
                                        ? 'bg-primary text-white shadow-lg'
                                        : 'bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>
                    <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <AnimatePresence>
                            {galleryImages.filter(img => activeGalleryFilter === 'All' || img.cat === activeGalleryFilter).map((img, idx) => (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    key={idx}
                                    className="relative group overflow-hidden rounded-xl h-64 cursor-pointer"
                                >
                                    <img src={img.src} alt={img.cat} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">{img.cat} Setup</span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </section>

                {/* 8. Customer Reviews */}
                <section className="bg-primary/5 dark:bg-primary/10 rounded-3xl p-12 text-center relative overflow-hidden">
                    <FaQuoteLeft className="text-6xl text-primary/10 absolute top-10 left-10" />
                    <div className="max-w-3xl mx-auto relative z-10">
                        <h2 className="text-3xl font-bold mb-2">Client Testimonials</h2>
                        <div className="flex justify-center items-center gap-2 mb-8 text-yellow-500">
                            <span className="font-bold text-gray-900 dark:text-white text-xl mr-2">4.9/5</span>
                            {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                        </div>

                        <div className="min-h-[200px]">
                            <AnimatePresence mode='wait'>
                                <motion.div
                                    key={currentReview}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <p className="text-xl md:text-2xl italic text-gray-700 dark:text-gray-300 leading-relaxed">
                                        "{testimonials[currentReview].content}"
                                    </p>
                                    <div className="flex items-center justify-center space-x-4">
                                        <img src={testimonials[currentReview].avatar} alt="User" className="w-12 h-12 rounded-full border-2 border-primary" />
                                        <div className="text-left">
                                            <div className="font-bold">{testimonials[currentReview].name}</div>
                                            <div className="text-sm text-primary">{testimonials[currentReview].role}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="flex justify-center gap-4 mt-8">
                            <button onClick={prevReview} className="p-2 rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 transition-colors shadow-sm">←</button>
                            <button onClick={nextReview} className="p-2 rounded-full bg-white dark:bg-gray-800 hover:bg-gray-100 transition-colors shadow-sm">→</button>
                        </div>
                    </div>
                </section>

                {/* 9. CTA */}
                <section className="text-center py-12">
                    <h2 className="text-4xl font-bold mb-8">Ready to Organize Your Event?</h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/booking/new" className="px-12 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full text-lg shadow-xl hover:shadow-2xl hover:shadow-primary/40 transform hover:-translate-y-1 transition-all">
                            Book Now
                        </Link>
                        <Link to="/contact" className="px-12 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 font-bold rounded-full text-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            Contact Planner
                        </Link>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default Events;
