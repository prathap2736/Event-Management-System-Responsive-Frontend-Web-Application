import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaWhatsapp,
    FaComments, FaCalendarCheck, FaFacebook, FaInstagram, FaLinkedin,
    FaTwitter, FaYoutube, FaQuestionCircle, FaChevronDown, FaChevronUp
} from 'react-icons/fa';

const Contact = () => {
    // --- State ---
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        location: '',
        budget: '',
        guests: '',
        message: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    // --- Validation ---
    const validate = () => {
        let tempErrors = {};
        if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
        if (!formData.email.trim()) {
            tempErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            tempErrors.email = "Email is invalid";
        }
        if (!formData.phone.trim()) tempErrors.phone = "Phone number is required";
        if (!formData.eventType) tempErrors.eventType = "Please select an event type";
        if (!formData.eventDate) tempErrors.eventDate = "Event date is required";
        if (!formData.location.trim()) tempErrors.location = "Location is required";
        if (!formData.message.trim()) tempErrors.message = "Message is required";

        setErrors(tempErrors);
        return Object.keys(tempErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            setTimeout(() => {
                setIsSubmitting(false);
                alert(`Message Sent Successfully!\n\nThank you, ${formData.fullName}. We will get back to you shortly.`);
                setFormData({
                    fullName: '', email: '', phone: '', eventType: '',
                    eventDate: '', location: '', budget: '', guests: '', message: ''
                });
            }, 1500);
        }
    };

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    // --- Data ---
    const eventTypes = ["Wedding", "Birthday", "Corporate", "Social Gathering", "Concert", "Other"];
    const faqs = [
        { q: "How early should I book an event?", a: "We recommend booking at least 1–2 months in advance to ensure availability and proper planning." },
        { q: "Can I customize my event package?", a: "Yes, we offer fully customizable event solutions tailored to your specific needs and budget." },
        { q: "Do you provide services outside Chennai?", a: "Yes, we manage events across India and have a network of trusted vendors nationwide." },
        { q: "Is advance payment required?", a: "Yes, 30% advance payment is required to confirm booking and secure dates." }
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark text-gray-900 dark:text-white transition-colors duration-300">

            {/* Header */}
            <div className="text-center mb-12 container mx-auto px-4">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4"
                >
                    Get in Touch
                </motion.h1>
                <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                    Ready to plan your dream event? Fill out the form below or contact us directly.
                </p>
            </div>

            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-12 pb-20">

                {/* Left Column: Form */}
                <div className="lg:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700"
                    >
                        <h2 className="text-2xl font-bold mb-6 flex items-center">
                            <FaEnvelope className="mr-3 text-primary" /> Send Us a Message
                        </h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Full Name */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Full Name</label>
                                <input
                                    type="text" name="fullName" value={formData.fullName} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.fullName ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all`}
                                    placeholder="John Doe"
                                />
                                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                            </div>

                            {/* Email */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all`}
                                    placeholder="john@example.com"
                                />
                                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                            </div>

                            {/* Phone */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Phone Number</label>
                                <input
                                    type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.phone ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all`}
                                    placeholder="+91 98765 43210"
                                />
                                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                            </div>

                            {/* Event Type */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Event Type</label>
                                <div className="relative">
                                    <select
                                        name="eventType" value={formData.eventType} onChange={handleChange}
                                        className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.eventType ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none appearance-none transition-all`}
                                    >
                                        <option value="">Select Event Type</option>
                                        {eventTypes.map(type => <option key={type} value={type}>{type}</option>)}
                                    </select>
                                    <FaChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                                {errors.eventType && <p className="text-red-500 text-xs mt-1">{errors.eventType}</p>}
                            </div>

                            {/* Date */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Event Date</label>
                                <input
                                    type="date" name="eventDate" value={formData.eventDate} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.eventDate ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all`}
                                />
                                {errors.eventDate && <p className="text-red-500 text-xs mt-1">{errors.eventDate}</p>}
                            </div>

                            {/* Location */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Event Location</label>
                                <input
                                    type="text" name="location" value={formData.location} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.location ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all`}
                                    placeholder="City, Venue..."
                                />
                                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                            </div>

                            {/* Budget & Guests */}
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Budget Range</label>
                                <input
                                    type="text" name="budget" value={formData.budget} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="Ex: ₹50,000 - ₹1 Lakh"
                                />
                            </div>
                            <div className="col-span-2 md:col-span-1">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Number of Guests</label>
                                <input
                                    type="number" name="guests" value={formData.guests} onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="Ex: 500"
                                />
                            </div>

                            {/* Message */}
                            <div className="col-span-2">
                                <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Message</label>
                                <textarea
                                    name="message" rows="4" value={formData.message} onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border ${errors.message ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'} focus:ring-2 focus:ring-primary outline-none transition-all resize-none`}
                                    placeholder="Tell us more about your event requirements..."
                                ></textarea>
                                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                            </div>

                            {/* Buttons */}
                            <div className="col-span-2 flex gap-4">
                                <button
                                    type="submit" disabled={isSubmitting}
                                    className="flex-1 py-4 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-xl hover:shadow-lg hover:shadow-primary/30 transform hover:-translate-y-1 transition-all disabled:opacity-70 flex justify-center items-center"
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit Inquiry'} <FaPaperPlane className="ml-2" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ fullName: '', email: '', phone: '', eventType: '', eventDate: '', location: '', budget: '', guests: '', message: '' })}
                                    className="px-8 py-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                                >
                                    Reset
                                </button>
                            </div>

                        </form>
                    </motion.div>
                </div>

                {/* Right Column: Info & Map */}
                <div className="space-y-8">

                    {/* Quick Contact */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-xl font-bold mb-6">Quick Contact Options</h3>
                        <div className="space-y-4">
                            <button className="w-full flex items-center p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors">
                                <FaComments className="text-2xl mr-4" />
                                <div className="text-left">
                                    <div className="font-bold">Live Chat Support</div>
                                    <div className="text-xs opacity-70">Chat instantly with planners</div>
                                </div>
                            </button>
                            <button className="w-full flex items-center p-4 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors">
                                <FaWhatsapp className="text-2xl mr-4" />
                                <div className="text-left">
                                    <div className="font-bold">WhatsApp Support</div>
                                    <div className="text-xs opacity-70">Direct booking assistance</div>
                                </div>
                            </button>
                            <button className="w-full flex items-center p-4 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-xl hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors">
                                <FaCalendarCheck className="text-2xl mr-4" />
                                <div className="text-left">
                                    <div className="font-bold">Schedule Consultation</div>
                                    <div className="text-xs opacity-70">Book a free call</div>
                                </div>
                            </button>
                        </div>
                    </motion.div>

                    {/* Emergency Support */}
                    <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-2">Urgent Event Support</h3>
                            <p className="text-white/80 text-sm mb-4">Event within 48 hours? Contact priority line:</p>
                            <div className="flex items-center font-bold text-lg mb-1"><FaPhone className="mr-3" /> +91 90000 00000</div>
                            <div className="flex items-center text-sm"><FaEnvelope className="mr-3" /> urgent@eventpro.com</div>
                        </div>
                        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    </div>

                    {/* Map */}
                    <div className="bg-white dark:bg-gray-800 rounded-3xl p-2 shadow-xl border border-gray-100 dark:border-gray-700 h-64 overflow-hidden">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15545.897371192868!2d80.20901246977539!3d13.06940730000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52667a42a0b7d3%3A0xb33157e8061406e9!2sEvent%20Management!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                            width="100%" height="100%" style={{ border: 0, borderRadius: '1rem' }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>

                </div>
            </div>

            {/* Bottom Sections */}
            <div className="bg-white dark:bg-gray-800 pt-20 pb-10">
                <div className="container mx-auto px-4">

                    {/* FAQ */}
                    <div className="max-w-4xl mx-auto mb-20">
                        <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-700/30 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors text-left"
                                    >
                                        <span className="font-bold text-lg text-gray-800 dark:text-white flex items-center">
                                            <FaQuestionCircle className="mr-3 text-primary" /> {faq.q}
                                        </span>
                                        {openFaq === index ? <FaChevronUp /> : <FaChevronDown />}
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === index && (
                                            <motion.div
                                                initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="p-6 text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-700">
                                                    {faq.a}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Newsletter & Social */}
                    <div className="bg-primary/5 dark:bg-primary/10 rounded-3xl p-12 text-center mb-20">
                        <div className="max-w-2xl mx-auto">
                            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
                            <p className="mb-8 text-gray-600 dark:text-gray-400">Subscribe for specific event offers and updates.</p>
                            <div className="flex flex-col sm:flex-row gap-4 mb-12">
                                <input type="email" placeholder="Enter your email" className="flex-1 px-6 py-4 rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-primary" />
                                <button className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors">Subscribe</button>
                            </div>

                            <div className="flex justify-center space-x-6">
                                {[FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaYoutube].map((Icon, i) => (
                                    <a key={i} href="#" className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary hover:scale-110 transition-all shadow-md">
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="text-center pb-12">
                        <h2 className="text-4xl font-bold mb-6">Ready To Plan Your Dream Event?</h2>
                        <Link to="/events" className="inline-block px-12 py-5 bg-gradient-to-r from-primary to-accent text-white font-bold rounded-full text-xl shadow-2xl hover:shadow-primary/50 transform hover:-translate-y-1 transition-all">
                            Book Your Event Now
                        </Link>
                    </div>

                </div>
            </div>

        </div>
    );
};

export default Contact;
