import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import bg from '../assets/background.avif';
import { ChevronRight } from "lucide-react";
import packages from '../data/packages.json';
import indiaStates from "../data/states.json";

function Home() {
  const navigate = useNavigate();
  // --- Current City States ---
  const [currentQuery, setCurrentQuery] = useState("");
  const [currentCities, setCurrentCities] = useState([]);
  const [selectedCurrentCity, setSelectedCurrentCity] = useState("");
  const [currentLoading, setCurrentLoading] = useState(false);

  // --- Destination State Selection ---
  const [destQuery, setDestQuery] = useState("");
  const [filteredStates, setFilteredStates] = useState([]);
  const [selectedDestState, setSelectedDestState] = useState("");

  // --- Search State ---
  const [hasSearched, setHasSearched] = useState(false);

  // Ref for explore trips section
  const exploreTripsRef = useRef(null);

  // Fetch cities from API
  const fetchCities = async (search, setCities, setLoading) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://wft-geo-db.p.rapidapi.com/v1/geo/countriesIds=IN&limit=10&namePrefix=${search}`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key": "471bdef699mshed7a89014b0d104p154d79jsn186eff098e48",
            "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
          },
        }
      );
      const data = await response.json();
      setCities(data.data || []);
    } catch (err) {
      console.error(err);
      setCities([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounce Current City input
  useEffect(() => {
    const delay = setTimeout(() => {
      if (currentQuery.length > 0) fetchCities(currentQuery, setCurrentCities, setCurrentLoading);
      else setCurrentCities([]);
    }, 300);

    return () => clearTimeout(delay);
  }, [currentQuery]);

  // Filter states based on destination query
  useEffect(() => {
    if (destQuery.length > 0) {
      const filtered = indiaStates.filter((state) =>
        state.toLowerCase().includes(destQuery.toLowerCase())
      );
      setFilteredStates(filtered);
    } else {
      setFilteredStates([]);
    }
  }, [destQuery]);

  // Clear functions
  const clearCurrent = () => { setCurrentQuery(""); setSelectedCurrentCity(""); setCurrentCities([]); };
  const clearDest = () => { setDestQuery(""); setSelectedDestState(""); setFilteredStates([]); };

  // Handle Search
  const handleSearch = () => {
    if (selectedDestState) {
      setHasSearched(true);
      // Scroll to explore trips section after a small delay to ensure render
      setTimeout(() => {
        exploreTripsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  return (
    <div className='h-full w-full bg-no-repeat bg-cover'>
      <div className='flex flex-col justify-center items-start px-6 md:px-36 min-h-screen space-y-6 bg-no-repeat bg-cover' style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url(${bg})`}}>
        <h1 className='text-white text-4xl md:text-6xl'>Search, Plan & Travel</h1>
        <p className="text-white w-full md:w-1/2 pb-4 text-sm md:text-base">
          Discover your next adventure with Tripzy! Plan your perfect trip effortlessly,
          explore cities, find curated travel experiences, and customize your journey according to your budget.
        </p>
        <div className="flex flex-col md:flex-row gap-4 md:gap-12 w-full">
          {/* Current City Input Field*/}
          <div className='w-full max-w-md relative'>
            <label className='block mb-2 text-[#f8f9fa] font-medium'>Select Current City</label>
            <div className="relative">
              <input
                type='text'
                value={currentQuery}
                onChange={(e) => setCurrentQuery(e.target.value)}
                placeholder='Your city name...'
                className='w-full md:w-80 p-3 pr-10 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200'
              />
              {currentQuery && (
                <button onClick={clearCurrent} className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors'>&times;</button>
              )}
            </div>
            {currentLoading && <p className='text-[#f8f9fa] mt-2'>Loading...</p>}
            {currentCities.length > 0 && (
              <ul className='border border-gray-400 mt-2 rounded-lg max-w-full md:max-w-[20rem] max-h-60 overflow-y-auto shadow-lg bg-[#f8f9fa] text-black transition-all duration-200'>
                {currentCities.map((city) => (
                  <li
                    key={city.id}
                    onClick={() => {
                      setSelectedCurrentCity(city.name);
                      setCurrentQuery(city.name);
                      setCurrentCities([]);
                    }}
                    className='px-4 py-2 hover:bg-blue-100 cursor-pointer transition-colors duration-150'
                  >
                    {city.name}, {city.region}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {/* Destination State Selection */}
          <div className='w-full max-w-md relative'>
            <label className='block mb-2 text-[#f8f9fa] font-medium'>Select Destination State</label>
            <div className="relative">
              <input
                type='text'
                value={destQuery}
                onChange={(e) => setDestQuery(e.target.value)}
                placeholder='Destination state...'
                className='w-full md:w-80 p-3 pr-10 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200'
              />
              {destQuery && (
                <button onClick={clearDest} className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors'>&times;</button>
              )}
            </div>
            {filteredStates.length > 0 && (
              <ul className='border border-gray-400 mt-2 rounded-lg max-w-full md:max-w-[20rem] max-h-60 overflow-y-auto shadow-lg bg-[#f8f9fa] text-black transition-all duration-200'>
                {filteredStates.map((state) => (
                  <li
                    key={state}
                    onClick={() => {
                      setSelectedDestState(state);
                      setDestQuery(state);
                      setFilteredStates([]);
                    }}
                    className='px-4 py-2 hover:bg-blue-100 cursor-pointer transition-colors duration-150'
                  >
                    {state}
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>
        <button onClick={handleSearch} className="text-white font-medium bg-blue-600 hover:bg-blue-200 hover:text-blue-900 transition-all duration-300 px-4 py-2 rounded-lg w-full md:w-auto">
          Search Trips
        </button>
      </div>

    <div id="explore" className="h-fit mt-8 md:mt-20 flex flex-col justify-start items-start px-6 md:px-36 gap-6" ref={exploreTripsRef}>
        <h2 className="text-black flex flex-row justify-center items-center gap-2 text-3xl md:text-4xl font-medium">Explore Trips <ChevronRight size={40}/> </h2>
        
        {hasSearched && selectedDestState ? (
          <div className="w-full">
            {packages.filter((trip) =>
              trip.destination.toLowerCase().includes(selectedDestState.toLowerCase())
            ).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 w-full">
                {packages
                  .filter((trip) =>
                    trip.destination.toLowerCase().includes(selectedDestState.toLowerCase())
                  )
                  .map((trip) => (
                    <div key={trip.id} className="trips border border-gray-300 rounded-lg h-fit p-3 mt-5 flex flex-col gap-1 shadow-sm">
                        <img className="rounded-md shadow-lg w-full h-44 md:h-48 object-cover" src={trip.image} alt={trip.title} />
                        <h2 className="text-xl font-medium text-gray-800">{trip.title}</h2>
                        <p className="text-sm text-gray-600">{trip.destination}</p>
                        <span className="flex flex-row gap-2 py-1 flex-wrap">
                            <p className="px-3 py-1 rounded-full text-green-800 font-medium text-xs bg-green-100">{trip.duration_days}D {trip.duration_nights}N</p>
                            <p className="px-3 py-1 rounded-full text-purple-800 font-medium text-xs bg-purple-100">{trip.provider}</p>
                        </span>
                        <p className="leading-5 text-gray-600 text-sm">{trip.summary}</p>
                        <div className="flex justify-between items-center mt-2">
                            <span className="text-2xl font-bold text-blue-600">₹{trip.price}</span>
                            <button onClick={() => navigate(`/package/${trip.id}`)} className="text-white font-medium bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-4 py-2 rounded-lg text-sm">Book a Seat</button>
                        </div>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-gray-600 text-lg font-medium">No trips found for {selectedDestState}.</p>
            )}
          </div>
        ) : hasSearched && !selectedDestState ? (
          <p className="text-gray-600 text-lg">Please select a destination state to search for trips.</p>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 w-full min-h-[100vh]">
              {packages.map((trip) => (
                  <div key={trip.id} className="trips border border-gray-300 rounded-lg h-fit p-3 mt-5 flex flex-col gap-1 shadow-sm">
                <img className="rounded-md shadow-lg w-full h-44 md:h-48 object-cover" src={trip.image} alt={trip.title} />
                      <h2 className="text-xl font-medium text-gray-800">{trip.title}</h2>
                      <p className="text-sm text-gray-600">{trip.destination}</p>
                      <span className="flex flex-row gap-2 py-1 flex-wrap">
                          <p className="px-3 py-1 rounded-full text-green-800 font-medium text-xs bg-green-100">{trip.duration_days}D {trip.duration_nights}N</p>
                          <p className="px-3 py-1 rounded-full text-purple-800 font-medium text-xs bg-purple-100">{trip.provider}</p>
                      </span>
                      <p className="leading-5 text-gray-600 text-sm">{trip.summary}</p>
                      <div className="flex justify-between items-center mt-2">
                          <span className="text-2xl font-bold text-blue-600">₹{trip.price}</span>
                          <button onClick={() => navigate(`/package/${trip.id}`)} className="text-white font-medium bg-blue-600 hover:bg-blue-700 transition-all duration-300 px-4 py-2 rounded-lg text-sm">Book a Seat</button>
                      </div>
                  </div>
              ))}
          </div>
        )}
    </div>
    </div>
  );
}

export default Home;
