import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { events } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { QRCodeCanvas } from 'qrcode.react';
import jsPDF from 'jspdf';
import { FaCheckCircle, FaDownload, FaTicketAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Booking = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [event, setEvent] = useState(null);
    const [step, setStep] = useState(1);
    const [quantity, setQuantity] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        const foundEvent = events.find(e => e.id === parseInt(id));
        if (foundEvent) {
            setEvent(foundEvent);
        }
    }, [id]);

    if (!event) return <div>Loading...</div>;

    const totalAmount = event.price * quantity;

    const handlePayment = () => {
        // Mock payment processing
        setTimeout(() => {
            setStep(3);
            setShowConfetti(true);
        }, 1500);
    };

    const downloadTicket = () => {
        const doc = new jsPDF();
        doc.setFont("helvetica", "bold");
        doc.setFontSize(22);
        doc.text("Event Ticket", 105, 20, null, null, "center");

        doc.setFontSize(16);
        doc.text(event.title, 20, 40);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text(`Date: ${event.date}`, 20, 55);
        doc.text(`Time: ${event.time}`, 20, 65);
        doc.text(`Location: ${event.location}`, 20, 75);
        doc.text(`Quantity: ${quantity}`, 20, 85);
        doc.text(`Total Paid: $${totalAmount}`, 20, 95);

        doc.text("Scan QR Code at entry:", 20, 115);
        // Add QR Code placeholder for PDF (actual image generation from canvas is complex in browser without ref, mocking text)
        doc.rect(20, 125, 50, 50);
        doc.text("[QR CODE]", 30, 150);

        doc.save("ticket.pdf");
    };

    return (
        <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark p-6 flex justify-center items-start">
            <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Order Summary */}
                <div className="md:col-span-1 glass dark:glass-dark p-6 rounded-2xl h-fit sticky top-24">
                    <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Order Summary</h3>
                    <img src={event.image} alt={event.title} className="w-full h-32 object-cover rounded-lg mb-4" />
                    <h4 className="font-bold text-gray-800 dark:text-gray-200 mb-2">{event.title}</h4>
                    <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
                        <div className="flex justify-between"><span>Date</span><span>{event.date}</span></div>
                        <div className="flex justify-between"><span>Time</span><span>{event.time}</span></div>
                    </div>
                    <div className="flex justify-between font-bold text-lg text-primary">
                        <span>Total</span>
                        <span>${totalAmount}</span>
                    </div>
                </div>

                {/* Booking Steps */}
                <div className="md:col-span-2">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass dark:glass-dark p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Select Tickets</h2>

                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <span className="block font-bold text-gray-800 dark:text-gray-200">General Admission</span>
                                    <span className="text-sm text-gray-500">${event.price} each</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-bold flex items-center justify-center hover:bg-gray-300">-</button>
                                    <span className="text-xl font-bold w-4 text-center dark:text-white">{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white font-bold flex items-center justify-center hover:bg-gray-300">+</button>
                                </div>
                            </div>

                            <button onClick={() => setStep(2)} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">
                                Continue to Payment
                            </button>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass dark:glass-dark p-8 rounded-2xl">
                            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Payment Method</h2>

                            <div className="space-y-4 mb-8">
                                {['Credit Card', 'PayPal', 'Google Pay'].map(method => (
                                    <div
                                        key={method}
                                        onClick={() => setPaymentMethod(method)}
                                        className={`p-4 rounded-xl border-2 cursor-pointer flex items-center justify-between ${paymentMethod === method ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'}`}
                                    >
                                        <span className="font-bold dark:text-gray-200">{method}</span>
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? 'border-primary' : 'border-gray-400'}`}>
                                            {paymentMethod === method && <div className="w-3 h-3 rounded-full bg-primary" />}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex space-x-4">
                                <button onClick={() => setStep(1)} className="flex-1 py-4 border border-gray-300 dark:border-gray-600 rounded-xl font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">
                                    Back
                                </button>
                                <button onClick={handlePayment} className="flex-1 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors">
                                    Pay ${totalAmount}
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass dark:glass-dark p-8 rounded-2xl text-center">
                            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                <FaCheckCircle size={40} />
                            </div>
                            <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Booking Confirmed!</h2>
                            <p className="text-gray-600 dark:text-gray-300 mb-8">
                                You have successfully booked {quantity} tickets for <span className="font-bold">{event.title}</span>.
                            </p>

                            <div className="bg-white p-4 rounded-xl inline-block mb-8 shadow-sm">
                                <QRCodeCanvas value={`TICKET-${event.id}-${user?.email || 'guest'}-${Date.now()}`} size={150} />
                            </div>

                            <div className="flex justify-center space-x-4">
                                <button onClick={downloadTicket} className="flex items-center px-6 py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700">
                                    <FaDownload className="mr-2" /> Download Ticket
                                </button>
                                <button onClick={() => navigate('/dashboard')} className="flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-xl font-bold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800">
                                    Go to Dashboard
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Booking;
