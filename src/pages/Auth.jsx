import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaGoogle, FaFacebookF, FaLock, FaEnvelope } from 'react-icons/fa';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login({ email, name: 'John Doe' });
        if (email.includes('admin')) {
            navigate('/admin-dashboard');
        } else {
            navigate('/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark relative overflow-hidden">
            {/* Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] bg-primary/20 rounded-full blur-[80px] animate-pulse"></div>
                <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] animate-pulse"></div>
            </div>

            <div className="relative z-10 w-full max-w-4xl h-[600px] bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">

                {/* Toggle Panel (Left for Login, Right for Register) */}
                <motion.div
                    className={`absolute top-0 h-full w-full md:w-1/2 bg-gradient-to-br from-primary to-accent z-20 flex flex-col items-center justify-center text-white p-10 transition-all duration-700 ease-in-out transform ${!isLogin ? 'md:translate-x-full' : ''}`}
                >
                    <h2 className="text-3xl font-bold mb-4">{isLogin ? "Welcome Back!" : "Hello, Friend!"}</h2>
                    <p className="mb-8 text-center text-white/90">
                        {isLogin ? "To keep connected with us please login with your personal info" : "Enter your personal details and start your journey with us"}
                    </p>
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="px-8 py-3 bg-transparent border-2 border-white rounded-full font-bold hover:bg-white hover:text-primary transition-all duration-300 transform active:scale-95"
                    >
                        {isLogin ? "Sign Up" : "Sign In"}
                    </button>
                </motion.div>

                {/* Forms Container */}
                <div className={`w-full md:w-1/2 p-10 flex items-center justify-center absolute top-0 h-full transition-all duration-700 ${!isLogin ? 'md:left-0' : 'md:left-1/2'}`}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={isLogin ? "login" : "register"}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="w-full max-w-sm"
                        >
                            <h2 className="text-3xl font-bold text-center text-primary mb-6">{isLogin ? "Sign In" : "Create Account"}</h2>

                            <div className="flex justify-center space-x-4 mb-6">
                                <button className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-primary text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                                    <FaGoogle />
                                </button>
                                <button className="p-3 rounded-full border border-gray-300 dark:border-gray-600 hover:border-primary text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                                    <FaFacebookF />
                                </button>
                            </div>

                            <p className="text-center text-gray-400 mb-6 text-sm">or use your email account</p>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                {!isLogin && (
                                    <div className="relative">
                                        <input type="text" placeholder="Name" className="w-full pl-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" />
                                    </div>
                                )}
                                <div className="relative">
                                    <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                                        required
                                    />
                                </div>
                                <div className="relative">
                                    <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:text-white"
                                        required
                                    />
                                </div>

                                {isLogin && (
                                    <div className="text-right">
                                        <a href="#" className="text-sm text-gray-500 hover:text-primary">Forgot Password?</a>
                                    </div>
                                )}

                                <button type="submit" className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:shadow-lg hover:shadow-primary/40 transform active:scale-95 transition-all duration-200">
                                    {isLogin ? "Sign In" : "Sign Up"}
                                </button>
                            </form>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Auth;
