import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pt-16 pb-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">EventHorizon</h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            The premium platform for managing and discovering world-class events. Create moments that matter.
                        </p>
                        <div className="flex space-x-4">
                            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-gray-400 hover:text-primary transition-colors transform hover:scale-110">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {['Home', 'About Us', 'Events', 'Contact', 'Blog'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Legal</h3>
                        <ul className="space-y-2">
                            {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'FAQ'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors text-sm">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Subscribe</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Get the latest updates and offers.</p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="flex-1 px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:border-primary"
                            />
                            <button className="px-4 py-2 bg-primary text-white rounded-r-lg hover:bg-opacity-90 transition-colors">
                                Join
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-center">
                    <p className="text-gray-500 text-sm">© 2024 EventHorizon. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
