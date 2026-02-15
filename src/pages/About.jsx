import React from 'react';
import { motion } from 'framer-motion';
import { FaUserShield, FaHandshake, FaPaintBrush, FaClock, FaLightbulb, FaCheck, FaStar, FaAward, FaCalendarCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark text-gray-900 dark:text-white overflow-hidden">
            <div className="container mx-auto px-4 py-12">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-6">Our Story</h1>
                    <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        EventHorizon started with a simple mission: to connect people through unforgettable experiences. Today, we are the leading platform for event discovery and management, creating memories that last a lifetime.
                    </p>
                </motion.div>

                {/* Why Choose Us */}
                <section className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Platform?</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            "User-Friendly Interface", "End-to-End Event Planning", "Verified & Trusted Vendors", "Secure Online Payments",
                            "Real-Time Booking Confirmation", "Budget Management Tools", "24/7 Customer Support", "Transparent Pricing"
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.05 }}
                                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 flex items-center space-x-4"
                            >
                                <div className="p-3 bg-primary/10 rounded-full text-primary">
                                    <FaCheck size={16} />
                                </div>
                                <span className="font-semibold text-gray-800 dark:text-gray-200">{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Our Core Values */}
                <section className="mb-24 bg-white dark:bg-gray-900/50 py-16 px-4 rounded-3xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-gray-600 dark:text-gray-400">The principles that guide everything we do.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {[
                            { icon: FaStar, title: "Excellence", desc: "We aim for perfection in every event." },
                            { icon: FaHandshake, title: "Integrity", desc: "Honest pricing and transparent communication." },
                            { icon: FaPaintBrush, title: "Creativity", desc: "Unique and innovative event concepts." },
                            { icon: FaClock, title: "Commitment", desc: "On-time execution without compromise." },
                            { icon: FaLightbulb, title: "Innovation", desc: "Smart digital solutions for modern events." }
                        ].map((value, idx) => (
                            <div key={idx} className="text-center group">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white text-3xl mb-6 shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                                    <value.icon />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Services Overview */}
                <section className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Comprehensive Services</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            "Venue Selection & Booking", "Catering & Hospitality", "Decoration & Theme Design", "Entertainment & Sound Systems",
                            "Photography & Videography", "Guest Management", "Online Invitation & RSVP", "Event Budget Tracking"
                        ].map((service, idx) => (
                            <div key={idx} className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-center font-medium">
                                {service}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Team Section */}
                <section className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Professional Team</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Our experienced team of planners, designers, and coordinators work together to ensure flawless execution and memorable experiences.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
                        {[
                            { name: "Sarah Jenkins", role: "Event Planner", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
                            { name: "Michael Chen", role: "Technical Manager", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
                            { name: "Emily Davis", role: "Vendor Coordinator", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
                            { name: "David Wilson", role: "Support Executive", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
                            { name: "Jessica Lee", role: "Creative Designer", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" }
                        ].map((member, idx) => (
                            <div key={idx} className="group relative overflow-hidden rounded-xl">
                                <img src={member.img} alt={member.name} className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                                    <h3 className="text-white font-bold text-lg">{member.name}</h3>
                                    <span className="text-primary text-sm font-medium">{member.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Timeline Journey */}
                <section className="mb-24">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
                    </div>
                    <div className="max-w-4xl mx-auto relative px-4">
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 dark:bg-gray-700"></div>
                        {[
                            { year: "2024", title: "Platform Launched", desc: "Started our journey with a vision to simplify event management." },
                            { year: "2025", title: "500+ Successful Events", desc: "Reached a major milestone of hosting over 500 successful events." },
                            { year: "2026", title: "Expanded Vendor Network", desc: "Partnered with top-tier vendors across the globe." },
                            { year: "2027", title: "AI Integration", desc: "Implementing AI-based planning tools for smarter events." }
                        ].map((milestone, idx) => (
                            <div key={idx} className={`relative flex items-center justify-between mb-12 ${idx % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                                <div className="w-5/12"></div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary rounded-full border-4 border-white dark:border-dark z-10"></div>
                                <div className={`w-5/12 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 ${idx % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                    <span className="text-primary font-bold text-xl block mb-2">{milestone.year}</span>
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{milestone.title}</h3>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm">{milestone.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Client Satisfaction */}
                <section className="mb-24 text-center">
                    <div className="max-w-3xl mx-auto bg-gradient-to-r from-primary/10 to-accent/10 p-12 rounded-3xl">
                        <FaAward className="text-5xl text-yellow-500 mx-auto mb-6" />
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Customer Satisfaction Is Our Priority</h2>
                        <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">We measure our success by the happiness of our clients. Our goal is to exceed expectations and create lasting memories.</p>
                        <div className="flex justify-center space-x-1 text-yellow-500 text-2xl mb-4">
                            {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                        </div>
                        <p className="font-bold text-gray-900 dark:text-white">- Happy Client</p>
                    </div>
                </section>

                {/* CTA */}
                <section className="text-center py-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Let’s Create Something Amazing Together</h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Link to="/contact" className="px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-full text-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors shadow-lg">
                            Contact Us
                        </Link>
                        <Link to="/events" className="px-10 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full text-lg hover:shadow-lg hover:shadow-primary/40 transition-shadow">
                            Book Your Event
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default About;
