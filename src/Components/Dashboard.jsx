import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUsers, FaHeart, FaClock, FaChartLine, FaStar, FaSignOutAlt, FaSearch, FaBell } from 'react-icons/fa';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  // Mock data for stats
  const stats = [
    { icon: FaUsers, label: 'Total Members', value: '45,230', change: '+12%', color: 'bg-blue-500' },
    { icon: FaHeart, label: 'Active Matches', value: '2,340', change: '+8%', color: 'bg-pink-500' },
    { icon: FaClock, label: 'Pending Requests', value: '156', change: '-3%', color: 'bg-yellow-500' },
    { icon: FaChartLine, label: 'Monthly Revenue', value: '$12,450', change: '+15%', color: 'bg-green-500' },
  ];

  // Mock testimonials data
  const testimonials = [
    { id: 1, name: 'Priya Sharma', college: 'IIT Delhi', rating: 5, feedback: 'Amazing platform for finding life partners!', approved: true },
    { id: 2, name: 'Rahul Kumar', college: 'NIT Trichy', rating: 4, feedback: 'Great matches, but need more filters.', approved: false },
    { id: 3, name: 'Anita Reddy', college: 'BITS Pilani', rating: 5, feedback: 'Found my soulmate here! Highly recommend.', approved: true },
  ];

  const renderOverview = () => (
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
  );

  const renderTestimonials = () => (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center">
          Recent Testimonials
          <button className="ml-auto bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Add New
          </button>
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">College</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Feedback</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {testimonials.map((testimonial) => (
              <tr key={testimonial.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{testimonial.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{testimonial.college}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{testimonial.feedback}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    testimonial.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {testimonial.approved ? 'Approved' : 'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                  {!testimonial.approved && (
                    <button className="text-green-600 hover:text-green-900 mr-3">Approve</button>
                  )}
                  <button className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'testimonials':
        return renderTestimonials();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Vivahaanam Admin</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <FaBell className="h-5 w-5 text-gray-500 cursor-pointer hover:text-gray-700" />
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-700">Admin User</span>
                <button onClick={handleLogout} className="flex items-center text-gray-500 hover:text-gray-700">
                  <FaSignOutAlt className="h-4 w-4 mr-1" /> Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-lg h-screen border-r border-gray-200">
          <nav className="mt-8 px-4">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab('overview'); }}
              className={`flex items-center px-4 py-3 rounded-lg mb-2 text-sm font-medium transition-colors ${
                activeTab === 'overview' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FaChartLine className="h-5 w-5 mr-3" /> Overview
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); setActiveTab('testimonials'); }}
              className={`flex items-center px-4 py-3 rounded-lg mb-2 text-sm font-medium transition-colors ${
                activeTab === 'testimonials' ? 'bg-pink-100 text-pink-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <FaStar className="h-5 w-5 mr-3" /> Testimonials
            </a>
            <a href="#" className="flex items-center px-4 py-3 rounded-lg mb-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
              <FaUsers className="h-5 w-5 mr-3" /> Users
            </a>
            <a href="#" className="flex items-center px-4 py-3 rounded-lg mb-2 text-sm font-medium text-gray-600 hover:bg-gray-100">
              <FaHeart className="h-5 w-5 mr-3" /> Matches
            </a>
            <a href="#" className="flex items-center px-4 py-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100">
              <FaClock className="h-5 w-5 mr-3" /> Settings
            </a>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard; 