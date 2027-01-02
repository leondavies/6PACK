'use client';

import { useState, useEffect } from 'react';
import { gyms, getUniqueCities, getUniqueChains, calculateDistance } from '../../data/gyms';
import { geocodeAddress, searchGymsNearby } from '../../services/googlePlaces';
import { GymFinderSEO } from '../../components/SEO';
import { track } from '../../utils/analytics';
import PageHeader from '../../components/PageHeader';

const field = 'block w-full border border-gray-400 bg-white px-3 py-3';

export default function GymFinderPage() {
  const [userLocation, setUserLocation] = useState(null);
  const [searchAddress, setSearchAddress] = useState('');
  const [displayedGyms, setDisplayedGyms] = useState(gyms); // Gyms to display
  const [loading, setLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [radius, setRadius] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('distance');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedChain, setSelectedChain] = useState('All Chains');
  const [useGooglePlaces, setUseGooglePlaces] = useState(false); // Track if we got Google Places results

  const cities = ['All Cities', ...getUniqueCities()];
  const chains = ['All Chains', ...getUniqueChains()];

  // Get user's current location
  const getCurrentLocation = async () => {
    setLoading(true);
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by this browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(location);
        await fetchNearbyGyms(location);
      },
      (error) => {
        let errorMessage = 'Unable to get your location. ';
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += 'Please allow location access.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += 'Location information unavailable.';
            break;
          case error.TIMEOUT:
            errorMessage += 'Location request timed out.';
            break;
          default:
            errorMessage += 'An unknown error occurred.';
            break;
        }
        setLocationError(errorMessage);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  // Handle address search using geocoding
  const handleAddressSearch = async () => {
    if (!searchAddress.trim()) return;

    setLoading(true);
    setLocationError('');

    try {
      const location = await geocodeAddress(searchAddress);
      setUserLocation(location);
      await fetchNearbyGyms(location);
    } catch (error) {
      console.error('Error geocoding address:', error);
      setLocationError(error.message || 'Location not found. Please try another search term.');
      setLoading(false);
    }
  };

  // Fetch nearby gyms - tries Google Places first, falls back to static data
  const fetchNearbyGyms = async (location) => {
    try {
      setLoading(true);

      // Try Google Places API first
      try {
        const nearbyGyms = await searchGymsNearby(location.lat, location.lng, radius * 1000);

        if (nearbyGyms && nearbyGyms.length > 0) {
          setDisplayedGyms(nearbyGyms);
          setUseGooglePlaces(true);
          // No location: only whether the search worked
          track('gym_search', { results: nearbyGyms.length, live: true });
          setLoading(false);
          return;
        }
      } catch (apiError) {
        console.log('Google Places API not available, using static data');
      }

      // Fallback to static data with distance calculation
      const gymsWithDistance = gyms.map(gym => ({
        ...gym,
        distance: calculateDistance(
          location.lat,
          location.lng,
          gym.coordinates.lat,
          gym.coordinates.lng
        )
      }));

      setDisplayedGyms(gymsWithDistance);
      setUseGooglePlaces(false);
      track('gym_search', { results: 0, live: false });
    } catch (error) {
      console.error('Error fetching nearby gyms:', error);
      setLocationError('Error loading gyms. Showing all available gyms.');

      // Still show gyms with calculated distance
      const gymsWithDistance = gyms.map(gym => ({
        ...gym,
        distance: location ? calculateDistance(
          location.lat,
          location.lng,
          gym.coordinates.lat,
          gym.coordinates.lng
        ) : null
      }));
      setDisplayedGyms(gymsWithDistance);
    } finally {
      setLoading(false);
    }
  };

  // Apply filters to the displayed gyms
  const getFilteredGyms = () => {
    let filtered = [...displayedGyms];

    // Filter by city (only for static data)
    if (!useGooglePlaces && selectedCity !== 'All Cities') {
      filtered = filtered.filter(gym => gym.city === selectedCity);
    }

    // Filter by chain (only for static data)
    if (!useGooglePlaces && selectedChain !== 'All Chains') {
      filtered = filtered.filter(gym => gym.chain === selectedChain);
    }

    // Apply rating filter
    if (ratingFilter > 0) {
      filtered = filtered.filter(gym => {
        const rating = gym.rating || 0;
        return rating >= ratingFilter;
      });
    }

    // Apply distance filter if user location is available
    if (userLocation && !useGooglePlaces) {
      filtered = filtered.map(gym => ({
        ...gym,
        distance: gym.distance || calculateDistance(
          userLocation.lat,
          userLocation.lng,
          gym.coordinates.lat,
          gym.coordinates.lng
        )
      })).filter(gym => gym.distance && gym.distance <= radius);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'distance':
        default:
          if (a.distance && b.distance) {
            return a.distance - b.distance;
          }
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  };

  const filteredGyms = getFilteredGyms();

  // Update displayed gyms when radius changes and we have a location
  useEffect(() => {
    if (userLocation && !useGooglePlaces) {
      // Recalculate distances for static gyms when radius changes
      const gymsWithDistance = displayedGyms.map(gym => ({
        ...gym,
        distance: calculateDistance(
          userLocation.lat,
          userLocation.lng,
          gym.coordinates.lat,
          gym.coordinates.lng
        )
      }));
      setDisplayedGyms(gymsWithDistance);
    }
  }, [radius, userLocation]);

  // Short facts for a gym. Google's nearby search leaves many of these out, so
  // only show the ones we have.
  const gymFacts = (gym) => {
    if (!useGooglePlaces) return typeof gym.distance === 'number' ? [`${gym.distance.toFixed(1)} km away`] : [];
    const price = typeof gym.priceLevel === 'number' ? '$'.repeat(gym.priceLevel) : gym.priceRange;
    return [
      typeof gym.distance === 'number' && `${gym.distance.toFixed(1)} km away`,
      gym.rating > 0 && `Rated ${gym.rating.toFixed(1)} out of 5`,
      price,
      gym.openNow === true && 'Open now',
      gym.openNow === false && 'Closed now',
    ].filter(Boolean);
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Gym Finder', url: '/gym-finder' }
  ];

  return (
    <>
      <GymFinderSEO breadcrumbs={breadcrumbs} />
      <PageHeader title="Find a gym" intro="Search any New Zealand town or address, or use your location." />

      <div className="wrap pb-20">
        <form
          role="search"
          onSubmit={(e) => { e.preventDefault(); handleAddressSearch(); }}
          className="grid gap-3 bg-gray-100 p-5 sm:grid-cols-[1fr_auto_auto] sm:p-6"
        >
          <input
            type="text"
            aria-label="Town or address"
            placeholder="Town or address, e.g. Petone"
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            className={`${field} text-lg`}
          />
          <button type="submit" disabled={loading} className="btn">Search</button>
          <button type="button" onClick={getCurrentLocation} disabled={loading} className="btn-line bg-white">
            Use my location
          </button>
        </form>

        <div aria-live="polite">
          {locationError && <p className="mt-4 border-l-4 border-primary-600 pl-4 text-primary-800">{locationError}</p>}
          {loading && <p className="mt-4 font-medium">Finding gyms near you…</p>}
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <h2 className="section-title">
              {filteredGyms.length} {filteredGyms.length === 1 ? 'gym' : 'gyms'}
              {userLocation && !useGooglePlaces && ` within ${radius} km`}
            </h2>
            <p className="mt-2 text-gray-700">
              {userLocation ? 'Near the place you searched' : 'A starting list. Search to see what is near you.'}
            </p>
          </div>
          <button type="button" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters} className="link py-2">
            {showFilters ? 'Hide filters' : 'Filter and sort'}
          </button>
        </div>

        {showFilters && (
          <div className="grid gap-4 border-b border-gray-200 py-5 sm:grid-cols-2 lg:grid-cols-4">
            {!useGooglePlaces && (
              <>
                <label className="font-medium">
                  City
                  <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)} className={`${field} mt-1`}>
                    {cities.map(city => <option key={city} value={city}>{city}</option>)}
                  </select>
                </label>
                <label className="font-medium">
                  Chain
                  <select value={selectedChain} onChange={(e) => setSelectedChain(e.target.value)} className={`${field} mt-1`}>
                    {chains.map(chain => <option key={chain} value={chain}>{chain}</option>)}
                  </select>
                </label>
              </>
            )}
            {userLocation && !useGooglePlaces && (
              <label className="font-medium">
                Within {radius} km
                <input type="range" min="1" max="50" value={radius} onChange={(e) => setRadius(parseInt(e.target.value))} className="mt-4 block w-full accent-primary-600" />
              </label>
            )}
            {useGooglePlaces && <label className="font-medium">
              Rating
              <select value={ratingFilter} onChange={(e) => setRatingFilter(parseFloat(e.target.value))} className={`${field} mt-1`}>
                <option value="0">Any</option>
                <option value="3">3.0 and up</option>
                <option value="3.5">3.5 and up</option>
                <option value="4">4.0 and up</option>
                <option value="4.5">4.5 and up</option>
              </select>
            </label>}
            <label className="font-medium">
              Sort by
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={`${field} mt-1`}>
                {userLocation && <option value="distance">Distance</option>}
                {useGooglePlaces && <option value="rating">Rating</option>}
                <option value="name">Name</option>
              </select>
            </label>
          </div>
        )}

        {filteredGyms.length > 0 ? (
          <ul>
            {filteredGyms.map(gym => (
              <li key={gym.id} className={`border-b border-gray-200 py-6 ${useGooglePlaces ? 'grid grid-cols-[6.5rem_1fr] gap-4 sm:grid-cols-[13rem_1fr] sm:gap-8' : ''}`}>
                {/* The static list only has stock photos and unchecked details, so show less of it */}
                {useGooglePlaces && <img src={gym.image} alt="" loading="lazy" className="aspect-square w-full bg-gray-200 object-cover sm:aspect-[3/2]" />}
                <div>
                  <h3 className="text-xl font-extrabold leading-tight sm:text-2xl">{gym.name}</h3>
                  <p className="mt-1 text-gray-700">{gym.address}</p>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                    {gymFacts(gym).map(fact => <span key={fact}>{fact}</span>)}
                  </p>
                  <p className="mt-3 flex gap-6">
                    <a
                      data-cta="gym_website"
                      href={gym.website || `https://www.google.com/search?q=${encodeURIComponent(`${gym.name} ${gym.address}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      {gym.website ? 'Website' : 'Look it up'}
                    </a>
                    {useGooglePlaces && gym.phone && <a data-cta="gym_call" href={`tel:${gym.phone}`} className="link">Call</a>}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-12">
            <p className="text-lg text-gray-700">No gyms match. Try another place or clear the filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCity('All Cities');
                setSelectedChain('All Chains');
                setRatingFilter(0);
                setRadius(50);
                setUserLocation(null);
                setUseGooglePlaces(false);
                setDisplayedGyms(gyms);
              }}
              className="btn mt-5"
            >
              Clear filters
            </button>
          </div>
        )}

        <p className="mt-10 max-w-2xl text-gray-700">
          Run a gym? <a data-cta="gym_sponsor_enquiry" href="mailto:info@6pack.co.nz?subject=Gym%20listing%20on%206Pack" className="link">Email us about a sponsored spot</a> at
          the top of these results.
        </p>
      </div>
    </>
  );
}
