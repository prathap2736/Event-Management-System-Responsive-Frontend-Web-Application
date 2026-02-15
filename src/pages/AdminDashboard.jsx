import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { stats } from '../data/mockData';
import { FaUsers, FaCalendarCheck, FaChartLine, FaDollarSign } from 'react-icons/fa';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const AdminDashboard = () => {
    const lineChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Revenue',
                data: [12000, 19000, 3000, 5000, 2000, 30000],
                borderColor: '#6C63FF',
                backgroundColor: 'rgba(108, 99, 255, 0.5)',
                tension: 0.4,
            },
        ],
    };

    const doughnutData = {
        labels: ['Technology', 'Music', 'Health', 'Business'],
        datasets: [
            {
                data: [12, 19, 3, 5],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const cards = [
        { title: 'Total Revenue', value: '$452,000', icon: FaDollarSign, color: 'bg-green-500' },
        { title: 'Total Users', value: stats.totalUsers, icon: FaUsers, color: 'bg-blue-500' },
        { title: 'Events Hosted', value: stats.totalEvents, icon: FaCalendarCheck, color: 'bg-purple-500' },
        { title: 'Growth Rate', value: '+24%', icon: FaChartLine, color: 'bg-pink-500' },
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50 dark:bg-dark p-6">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Overview</h1>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {cards.map((card, index) => (
                        <div key={index} className="glass dark:glass-dark p-6 rounded-2xl flex items-center space-x-4 hover:transform hover:scale-105 transition-transform duration-300">
                            <div className={`p-4 rounded-full text-white shadow-lg ${card.color}`}>
                                <card.icon size={24} />
                            </div>
                            <div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">{card.title}</p>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{card.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    <div className="lg:col-span-2 glass dark:glass-dark p-6 rounded-2xl shadow-lg">
                        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Revenue Analytics</h3>
                        <div className="h-80 w-full">
                            <Line options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' } } }} data={lineChartData} />
                        </div>
                    </div>

                    <div className="lg:col-span-1 glass dark:glass-dark p-6 rounded-2xl shadow-lg flex flex-col items-center">
                        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Events by Category</h3>
                        <div className="h-64 w-full flex justify-center">
                            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;
