import React from 'react';
import { MapPin, Users, Zap, Heart, Globe, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-gray-50">
      {/* Hero Section */}
      <div className="text-black pt-24 px-36">
        <h1 className="text-5xl font-bold mb-4">About Tripzy</h1>
        <p className="text-xl text-gray-500 max-w-2xl">
          Your ultimate travel companion for discovering, planning, and experiencing unforgettable journeys across India.
        </p>
      </div>

      {/* Main Content */}
      <div className="px-36 py-4">
        {/* Mission Statement */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            At <span className="font-bold text-blue-600">Tripzy</span>, we believe that travel is not just about reaching a destination—it's about the experiences, connections, and memories you create along the way. Our mission is to make travel planning simple, affordable, and accessible to everyone.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            We curate the best travel packages across all 31 Indian states, from the majestic Himalayas to the serene backwaters of Kerala, ensuring that every traveler finds their perfect getaway.
          </p>
        </div>

        {/* What is Tripzy */}
        <div className="mb-16 bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">What is Tripzy?</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Tripzy is a comprehensive travel planning platform designed to simplify your vacation dreams. Whether you're seeking adventure in the mountains, relaxation on beaches, spiritual experiences at temples, or cultural immersion in vibrant cities—Tripzy has you covered.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">🎯 Smart Search & Filtering</h3>
              <p className="text-gray-700">Search trips by state and find curated packages that match your preferences and budget instantly.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">📍 All-India Coverage</h3>
              <p className="text-gray-700">Explore tourism packages from all 31 Indian states, from popular destinations to hidden gems.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">💰 Transparent Pricing</h3>
              <p className="text-gray-700">No hidden costs. See everything upfront—duration, price, inclusions, and cancellation policies.</p>
            </div>
            <div className="border-l-4 border-blue-600 pl-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">📱 Easy Booking</h3>
              <p className="text-gray-700">Book your dream trip in just a few clicks with our streamlined booking process.</p>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Why Choose Tripzy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Globe size={48} className="text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pan-India Coverage</h3>
              <p className="text-gray-700">
                From Kashmir's houseboats to Kanyakumari's shores, explore packages across all of India's diverse regions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Users size={48} className="text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Trusted Partners</h3>
              <p className="text-gray-700">
                Work with verified tour operators, hotels, and service providers to ensure quality experiences.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Zap size={48} className="text-yellow-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Quick & Easy Booking</h3>
              <p className="text-gray-700">
                Search, compare, and book your perfect trip in minutes with our intuitive platform.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Heart size={48} className="text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Personalized Experience</h3>
              <p className="text-gray-700">
                Filter by state, duration, price, and provider to find trips tailored to your preferences.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <MapPin size={48} className="text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Detailed Information</h3>
              <p className="text-gray-700">
                Comprehensive trip details including itineraries, inclusions, and what to expect.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
              <Award size={48} className="text-indigo-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-700">
                Every package is carefully vetted for quality, safety, and memorable experiences.
              </p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-16 bg-blue-50 p-8 rounded-lg">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">How Tripzy Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Search</h3>
              <p className="text-gray-700">Select your destination state and search for available packages.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Compare</h3>
              <p className="text-gray-700">Browse detailed information about multiple packages and compare options.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Book</h3>
              <p className="text-gray-700">Select your preferred trip and complete the easy booking process.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 text-xl font-bold">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Explore</h3>
              <p className="text-gray-700">Enjoy your adventure and create unforgettable memories!</p>
            </div>
          </div>
        </div>

        {/* Our Coverage */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Coverage</h2>
          <p className="text-lg text-gray-700 mb-8">
            Tripzy offers curated travel packages for all major tourism states across India:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Uttarakhand', 'Goa', 'Kerala', 'Rajasthan',
              'Himachal Pradesh', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh',
              'Sikkim', 'Odisha', 'West Bengal', 'Andhra Pradesh',
              'Telangana', 'Gujarat', 'Maharashtra', 'Madhya Pradesh',
              'Chhattisgarh', 'Jharkhand', 'Bihar', 'Punjab',
              'Haryana', 'Delhi', 'J&K', 'Ladakh',
              'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland',
              'Arunachal Pradesh', 'Assam', 'Tripura'
            ].map((state) => (
              <div key={state} className="bg-blue-100 text-blue-900 p-4 rounded-lg font-semibold text-center hover:bg-blue-200 transition-colors duration-200">
                {state}
              </div>
            ))}
          </div>
        </div>

        {/* Vision */}
        <div className="mb-16 bg-gradient-to-r from-blue-50 to-blue-100 p-8 rounded-lg border-l-4 border-blue-600">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Vision</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            We envision a world where travel is accessible, affordable, and transformative for everyone. Tripzy aims to democratize travel by making it easy for Indians to explore their own country and discover the incredible diversity that India has to offer.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Whether you're a solo traveler seeking adventure, a couple looking for romance, a family wanting quality time, or a group of friends seeking thrills—Tripzy is your trusted companion in making every journey memorable.
          </p>
        </div>

        {/* Call to Action */}
        <div className="bg-blue-600 text-white p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-lg mb-6">
            Start your journey with Tripzy today and discover the best travel experiences across India.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            Start Exploring Trips
          </button>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="bg-gray-900 text-white py-12 px-36 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-blue-400">31</p>
            <p className="text-lg text-gray-300">States Covered</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-green-400">100+</p>
            <p className="text-lg text-gray-300">Travel Packages</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-yellow-400">50+</p>
            <p className="text-lg text-gray-300">Partner Providers</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-purple-400">1000+</p>
            <p className="text-lg text-gray-300">Happy Travelers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
