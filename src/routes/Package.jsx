import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, DollarSign, Users, PhoneCall, Currency, CurrencyIcon, LucideCurrency, IndianRupee } from 'lucide-react';
import packages from '../data/packages.json';

function Package() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booked, setBooked] = useState(false);

  const trip = packages.find(pkg => pkg.id === id);

  if (!trip) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Trip Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="text-white font-medium bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-6 py-3 rounded-lg">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleBooking = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 3000);
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Header with Back Button */}
      <div className="pt-6 px-6 md:px-36 mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200">
          <ArrowLeft size={24} />
          Back to Home
        </button>
      </div>

      {/* Main Content */}
      <div className="px-6 md:px-36 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Section - Image & Main Info */}
          <div className="lg:col-span-2">
            {/* Hero Image */}
            <div className="rounded-lg overflow-hidden shadow-lg mb-6 h-60 md:h-96">
              <img
                src={trip.image}
                alt={trip.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            {/* Trip Title */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-4xl font-semibold text-gray-900 mb-2">{trip.title}</h1>
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin size={20} className="text-blue-600" />
                <p className="text-base">{trip.destination}</p>
              </div>
              {/* Mobile-only Pricing & Book CTA (shows below title/location) */}
              <div className="md:hidden bg-white p-4 rounded-lg shadow mt-4">
                <div className="mb-3">
                  <p className="text-gray-500 text-sm mb-1">Total Price for {trip.duration_days} days</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-blue-600">₹{trip.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm">per person</span>
                  </div>
                </div>

                <button
                  onClick={handleBooking}
                  className={`w-full font-bold py-3 px-4 rounded-lg text-base transition-all duration-300 mb-2 ${
                    booked
                      ? 'bg-green-600 hover:bg-green-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {booked ? '✓ Booked Successfully' : 'Book a Seat'}
                </button>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-16 gap-y-4 mb-6 bg-white p-6 rounded-lg shadow">
              <div className="flex flex-col items-center text-center">
                <Clock size={26} className="text-blue-600 mb-2" />
                <p className="text-gray-500 text-sm mb-1">Duration</p>
                <p className="font-semibold text-gray-900">{trip.duration_days}D {trip.duration_nights}N</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <DollarSign size={26} className="text-green-600 mb-2" />
                <p className="text-gray-500 text-sm mb-1">Price per person</p>
                <p className="font-semibold text-gray-900">₹{trip.price.toLocaleString()}</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <Users size={26} className="text-purple-600 mb-2" />
                <p className="text-gray-500 text-sm mb-1">Provider</p>
                <p className="font-semibold text-gray-900">{trip.provider}</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="text-2xl mb-2"><IndianRupee /></div>
                <p className="text-gray-500 text-sm mb-1">Currency</p>
                <p className="font-semibold text-gray-900">{trip.currency}</p>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Trip Highlights</h2>
              <p className="text-gray-500 text-base leading-relaxed">
                {trip.summary}
              </p>
            </div>

            {/* What's Included */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">What's Included</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">Professional tour guide & expert support</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">Accommodation in selected hotels/resorts</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">All meals (breakfast, lunch & dinner)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">Transportation & ground transfers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">Entry fees to attractions & activities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 font-bold mt-1">✓</span>
                  <span className="text-gray-500 text-sm">Travel insurance coverage</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Section - Booking Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 md:sticky md:top-24">
              {/* Price Summary */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-gray-500 text-sm mb-2">Total Price for {trip.duration_days} days</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold text-blue-600">₹{trip.price.toLocaleString()}</span>
                  <span className="text-gray-500">per person</span>
                </div>
              </div>

              {/* Trip Info */}
              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-1">Duration</p>
                  <p className="text-lg font-semibold text-gray-900">{trip.duration_days} Days & {trip.duration_nights} Nights</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-1">Destination</p>
                  <p className="text-lg font-semibold text-gray-900">{trip.destination}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm font-medium mb-1">Provider</p>
                  <p className="text-lg font-semibold text-gray-900">{trip.provider}</p>
                </div>
              </div>

              {/* Booking Status */}
              {booked && (
                <div className="mb-4 p-4 bg-green-100 border border-green-400 rounded-lg">
                  <p className="text-green-800 font-semibold text-center">✓ Booking Confirmed!</p>
                  <p className="text-green-700 text-sm text-center mt-1">Check your email for confirmation</p>
                </div>
              )}

              {/* Book Button */}
              <button
                onClick={handleBooking}
                className={`w-full font-semibold py-3 px-4 rounded-lg text-lg transition-all duration-300 mb-3 ${
                  booked
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {booked ? '✓ Booked Successfully' : 'Book a Seat'}
              </button>

              {/* Additional Info */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-900 text-sm">
                  <span className="font-semibold flex justify-start items-center gap-2"><PhoneCall size={20}/> Need help?</span> Contact our support team for booking assistance and special requests.
                </p>
              </div>

              {/* Cancellation Policy */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-500">
                  <span className="font-semibold">Cancellation Policy:</span> Free cancellation up to 7 days before the trip date.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Package;