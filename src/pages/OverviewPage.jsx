// src/pages/OverviewPage.jsx (Individual page for Overview)
import React from 'react';
import { FaUsers, FaHeart, FaClock, FaChartLine } from 'react-icons/fa';

const OverviewPage = () => {
  // Mock data for stats
  const stats = [
    { icon: FaUsers, label: 'Total Members', value: '45,230', change: '+12%', color: 'bg-blue-500' },
    { icon: FaHeart, label: 'Active Matches', value: '2,340', change: '+8%', color: 'bg-pink-500' },
    { icon: FaClock, label: 'Pending Requests', value: '156', change: '-3%', color: 'bg-yellow-500' },
    { icon: FaChartLine, label: 'Monthly Revenue', value: '$12,450', change: '+15%', color: 'bg-green-500' },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-transform duration-300 ${stat.color}`}>
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${stat.color} text-white`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change} from last month
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {/* Add more overview content like charts here */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <p className="text-gray-600">Welcome to your admin dashboard. Monitor key metrics and quick actions.</p>
      </div>
    </div>
  );
};

export default OverviewPage;