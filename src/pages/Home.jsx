import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import gsap from 'gsap';
import { events, stats, testimonials } from '../data/mockData';
import EventCard from '../components/EventCard';
import { FaRocket, FaGlobe, FaUsers, FaArrowRight, FaCheckCircle, FaStar } from 'react-icons/fa';
import CountUp from 'react-countup';
import VisibilitySensor from 'react-visibility-sensor';

const Home = () => {
    const [activeService, setActiveService] = React.useState('All');
    const [currentSlide, setCurrentSlide] = React.useState(0);

    const heroImages = [
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1600"
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });

        // GSAP Hero Animation
        gsap.fromTo(".hero-text",
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power3.out" }
        );
    }, []);

    return (
        <div className="overflow-hidden">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white dark:bg-dark">
                {/* Animated Background Image Slider */}
                <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
                    {heroImages.map((img, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <img src={img} alt={`Slide ${index}`} className="w-full h-full object-cover" />
                            {/* Overlay for readability */}
                            <div className="absolute inset-0 bg-white/70 dark:bg-black/70 backdrop-blur-[2px]"></div>
                        </div>
                    ))}
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center">
                    <h1
                        className="hero-text text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent leading-tight"
                    >
                        Discover & Book <br />
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            World-Class Events
                        </span>
                    </h1>

                    <p
                        className="hero-text text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto"
                    >
                        The premium platform for managing, discovering, and booking events. From tech summits to music festivals, we have it all.
                    </p>

                    <div
                        className="hero-text flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link
                            to="/events"
                            className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-primary/40 transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-2"
                        >
                            Explore Events <FaArrowRight />
                        </Link>
                        <Link
                            to="/about"
                            className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-white rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400 dark:text-gray-500"
                >
                    <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center p-1">
                        <div className="w-1 h-3 bg-current rounded-full"></div>
                    </div>
                </motion.div>
            </section>

            {/* Trusted By */}
            <section className="py-10 bg-white dark:bg-dark border-b border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4">
                    <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-6">Trusted by industry leaders</p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {['Google', 'Microsoft', 'Spotify', 'Amazon', 'Netflix'].map((brand, idx) => (
                            <div key={idx} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-primary cursor-pointer transition-colors px-4">
                                {brand}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Upcoming Events</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {events.slice(0, 4).map((event, index) => (
                            <div key={event.id} data-aos="fade-up" data-aos-delay={index * 100}>
                                <EventCard event={event} />
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 text-center" data-aos="fade-up">
                        <Link to="/events" className="inline-block px-8 py-3 border border-primary text-primary dark:text-white rounded-full font-medium hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-primary/30">
                            View All Events
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 relative bg-gradient-to-br from-primary to-purple-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div data-aos="zoom-in">
                            <div className="text-4xl md:text-5xl font-bold mb-2">
                                <CountUp end={stats.totalEvents} duration={2.5} enableScrollSpy />+
                            </div>
                            <div className="text-white/80">Events Hosted</div>
                        </div>
                        <div data-aos="zoom-in" data-aos-delay="100">
                            <div className="text-4xl md:text-5xl font-bold mb-2">
                                <CountUp end={stats.totalUsers} duration={2.5} enableScrollSpy />+
                            </div>
                            <div className="text-white/80">Active Users</div>
                        </div>
                        <div data-aos="zoom-in" data-aos-delay="200">
                            <div className="text-4xl md:text-5xl font-bold mb-2">
                                <CountUp end={99} duration={2.5} enableScrollSpy />%
                            </div>
                            <div className="text-white/80">Satisfaction Rate</div>
                        </div>
                        <div data-aos="zoom-in" data-aos-delay="300">
                            <div className="text-4xl md:text-5xl font-bold mb-2">
                                24/7
                            </div>
                            <div className="text-white/80">Support Available</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Services */}
            <section className="py-20 bg-gray-50 dark:bg-dark">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Premium Services</h2>
                        <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-8"></div>
                        <div className="flex flex-wrap justify-center gap-4 mb-12">
                            {['All', 'Wedding', 'Corporate', 'Social', 'Entertainment', 'Others'].map((category, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveService(category)}
                                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeService === category ? 'bg-primary text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700 hover:bg-gray-50'}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: "Wedding Events", category: "Wedding", desc: "Elegant decorations, catering, and full wedding coordination.", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800" },
                            { title: "Birthday Parties", category: "Social", desc: "Theme-based decorations and entertainment arrangements.", img: "https://images.unsplash.com/photo-1530103862676-de3c9fa59cd7?auto=format&fit=crop&q=80&w=800" },
                            { title: "Corporate Events", category: "Corporate", desc: "Seminars, conferences, product launches.", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800" },
                            { title: "College & School Events", category: "Others", desc: "Cultural events, annual day functions.", img: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=800" },
                            { title: "Concerts & Live Shows", category: "Entertainment", desc: "Sound systems, lighting, stage setup.", img: "https://images.unsplash.com/photo-1459749411177-2a2faba75b72?auto=format&fit=crop&q=80&w=800" },
                            { title: "Sports Events", category: "Entertainment", desc: "Tournament planning and management.", img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800" }
                        ].filter(service => activeService === 'All' || service.category === activeService).map((service, idx) => (
                            <div key={idx} className="group relative overflow-hidden rounded-2xl shadow-lg h-64 cursor-pointer" data-aos="fade-up" data-aos-delay={idx * 100}>
                                <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 transition-opacity duration-300">
                                    <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                                    <p className="text-gray-200 text-sm">{service.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-white dark:bg-dark">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Why Choose EventHorizon</h2>
                        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">We provide the most seamless and premium experience for both organizers and attendees.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { icon: FaRocket, title: "Fast Booking", desc: "Book your tickets in seconds with our optimized flow." },
                            { icon: FaGlobe, title: "Global Reach", desc: "Access events from all over the world." },
                            { icon: FaCheckCircle, title: "Verified Events", desc: "All events are verified for authenticity and quality." }
                        ].map((item, idx) => (
                            <div key={idx} className="glass dark:glass-dark p-8 rounded-2xl text-center hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-700" data-aos="fade-up" data-aos-delay={idx * 100}>
                                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                                    <item.icon size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white dark:bg-dark border-t border-gray-100 dark:border-gray-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">How It Works</h2>
                        <p className="text-gray-600 dark:text-gray-400">Your journey to the perfect event in 3 simple steps.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0"></div>

                        {[
                            { step: "01", title: "Discover", desc: "Browse through thousands of exclusive events." },
                            { step: "02", title: "Book", desc: "Secure your spot with our seamless checkout." },
                            { step: "03", title: "Enjoy", desc: "Attend the event and make unforgettable memories." }
                        ].map((item, idx) => (
                            <div key={idx} className="relative z-10 bg-white dark:bg-dark p-6 text-center group">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-2xl font-bold text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{item.title}</h3>
                                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Plans */}
            <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">Pricing Plans</h2>
                        <p className="text-gray-600 dark:text-gray-400">Choose the perfect plan for your event needs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
                        {/* Basic */}
                        <div className="bg-white dark:bg-dark p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:-translate-y-2 transition-transform duration-300" data-aos="fade-up" data-aos-delay="0">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Basic Plan</h3>
                            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">$29<span className="text-lg text-gray-500 font-normal">/event</span></div>
                            <ul className="space-y-4 mb-8 text-gray-600 dark:text-gray-400">
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Basic Event Listing</li>
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> up to 100 Attendees</li>
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Email Support</li>
                            </ul>
                            <button className="w-full py-3 rounded-full border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">Choose Basic</button>
                        </div>

                        {/* Premium (Highlighted) */}
                        <div className="bg-gradient-to-br from-primary to-accent p-1 rounded-2xl shadow-2xl transform scale-105 z-10" data-aos="fade-up" data-aos-delay="100">
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl h-full relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-bl-lg text-black uppercase">Most Popular</div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Premium Plan</h3>
                                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-6">$99<span className="text-lg text-gray-500 font-normal">/event</span></div>
                                <ul className="space-y-4 mb-8 text-gray-600 dark:text-gray-300">
                                    <li className="flex items-center"><FaCheckCircle className="text-primary mr-2" /> Featured Listing</li>
                                    <li className="flex items-center"><FaCheckCircle className="text-primary mr-2" /> Unlimited Attendees</li>
                                    <li className="flex items-center"><FaCheckCircle className="text-primary mr-2" /> Priority Support</li>
                                    <li className="flex items-center"><FaCheckCircle className="text-primary mr-2" /> Analytics Dashboard</li>
                                </ul>
                                <button className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-bold shadow-lg hover:shadow-primary/40 transition-shadow">Choose Premium</button>
                            </div>
                        </div>

                        {/* Standard */}
                        <div className="bg-white dark:bg-dark p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 hover:-translate-y-2 transition-transform duration-300" data-aos="fade-up" data-aos-delay="200">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Standard Plan</h3>
                            <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">$59<span className="text-lg text-gray-500 font-normal">/event</span></div>
                            <ul className="space-y-4 mb-8 text-gray-600 dark:text-gray-400">
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Enhanced Listing</li>
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> up to 500 Attendees</li>
                                <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Mobile App Access</li>
                            </ul>
                            <button className="w-full py-3 rounded-full border border-primary text-primary font-bold hover:bg-primary hover:text-white transition-colors">Choose Standard</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20 bg-primary/5 dark:bg-primary/10">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Stay Updated</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-8">Subscribe to our newsletter to get the latest event updates and exclusive offers.</p>

                        <form className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-6 py-4 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
                            />
                            <button className="px-8 py-4 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors shadow-lg">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-gray-50 dark:bg-gray-900/50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16" data-aos="fade-up">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">What People Say</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {testimonials.map((t, i) => (
                            <div key={t.id} className="glass dark:glass-dark p-8 rounded-2xl shadow-sm" data-aos="fade-left" data-aos-delay={i * 100}>
                                <div className="flex items-center mb-6">
                                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full mr-4 border-2 border-primary" />
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">{t.name}</h4>
                                        <span className="text-sm text-primary">{t.role}</span>
                                    </div>
                                    <div className="ml-auto text-yellow-500 flex">
                                        {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 italic">"{t.content}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20">
                <div className="container mx-auto px-4 text-center">
                    <div className="bg-gradient-to-r from-dark to-gray-900 dark:from-gray-800 dark:to-black rounded-3xl p-12 md:p-20 relative overflow-hidden shadow-2xl" data-aos="zoom-in-up">
                        <div className="absolute top-0 right-0 p-12 opacity-10 transform translate-x-1/2 -translate-y-1/2">
                            <FaRocket size={300} text-white />
                        </div>

                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative z-10">Ready to Experience the Extraordinary?</h2>
                        <p className="text-gray-300 mb-8 max-w-2xl mx-auto relative z-10 text-lg">Join thousands of others who are discovering their next passion connecting with like-minded people.</p>

                        <div className="relative z-10">
                            <Link to="/auth" className="px-10 py-4 bg-white text-primary font-bold rounded-full text-lg hover:bg-gray-100 transition-colors shadow-lg">
                                Get Started Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
