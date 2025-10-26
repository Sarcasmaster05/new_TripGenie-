
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Trip, AppState, User, TripFormData } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import Testimonials from './components/Testimonials';
import TripForm from './components/TripForm';
import ItineraryDisplay from './components/ItineraryDisplay';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [tripData, setTripData] = useState<Trip | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [savedTrips, setSavedTrips] = useState<Trip[]>([]);

  useEffect(() => {
    // Simulate checking for a logged-in user from localStorage
    const loggedInUser = localStorage.getItem('tripgenie_user');
    if (loggedInUser) {
      const user: User = JSON.parse(loggedInUser);
      setCurrentUser(user);
      const userTrips = localStorage.getItem(`tripgenie_trips_${user.email}`);
      if (userTrips) {
        setSavedTrips(JSON.parse(userTrips));
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('tripgenie_user');
    setCurrentUser(null);
    setSavedTrips([]);
    setAppState(AppState.HOME);
  };
  
  const handleSaveTrip = () => {
      if (!tripData || !currentUser) return;
      
      const isAlreadySaved = savedTrips.some(trip => trip.title === tripData.title && trip.location === tripData.location);
      if (isAlreadySaved) {
          alert("This trip is already saved!");
          return;
      }

      const updatedTrips = [...savedTrips, tripData];
      setSavedTrips(updatedTrips);
      localStorage.setItem(`tripgenie_trips_${currentUser.email}`, JSON.stringify(updatedTrips));
      alert("Trip saved successfully!");
  };

  const handleDeleteTrip = (tripToDelete: Trip) => {
    if (!currentUser) return;
    const updatedTrips = savedTrips.filter(trip => trip.title !== tripToDelete.title || trip.location !== tripToDelete.location);
    setSavedTrips(updatedTrips);
    localStorage.setItem(`tripgenie_trips_${currentUser.email}`, JSON.stringify(updatedTrips));
  };
  
  const handleViewTrip = (trip: Trip) => {
    setTripData(trip);
    setAppState(AppState.ITINERARY);
  };

  const generateItinerary = async (formData: TripFormData) => {
    setAppState(AppState.LOADING);
    setError(null);

    const prompt = `
      You are TripGenie, an expert travel planner for India. Create a personalized, detailed, and exciting travel itinerary based on the following user requirements. The destination must be within India.

      User Inputs:
      - Destination: ${formData.location}
      - Budget: ${formData.budget} per person
      - Duration: ${formData.days} days
      - Companions: ${formData.companions}
      - Desired Activities: ${formData.activities}

      Your task is to generate a comprehensive travel plan in JSON format. The plan should include:
      1.  A creative and appealing title for the trip.
      2.  A brief, engaging summary of the trip.
      3.  A detailed day-by-day itinerary. For each day, provide a title, a detailed description of activities, and a suggestion for a meal (e.g., "Lunch at a local dhaba").
      4.  Three suggestions for nearby hotels with a short description and an estimated price range (e.g., "₹3000-₹5000 per night").
      5.  Three suggestions for "hidden gems" - unique, lesser-known spots or experiences near the destination, with compelling descriptions.
      6.  A realistic latitude and longitude for the main destination for map plotting.

      Do not include any introductory text before the JSON object. The entire output must be a single, valid JSON object that adheres to the provided schema.
    `;

    try {
        if (!process.env.API_KEY) {
            throw new Error("API key is not configured.");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        location: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        latitude: { type: Type.NUMBER },
                        longitude: { type: Type.NUMBER },
                        itinerary: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    day: { type: Type.INTEGER },
                                    title: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    mealSuggestion: { type: Type.STRING },
                                },
                            },
                        },
                        hotels: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    priceRange: { type: Type.STRING },
                                    latitude: { type: Type.NUMBER },
                                    longitude: { type: Type.NUMBER },
                                },
                            },
                        },
                        hiddenGems: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    name: { type: Type.STRING },
                                    description: { type: Type.STRING },
                                    latitude: { type: Type.NUMBER },
                                    longitude: { type: Type.NUMBER },
                                },
                            },
                        },
                    },
                },
            },
        });
        
        const jsonText = response.text.trim();
        const parsedTrip: Trip = JSON.parse(jsonText);

        setTripData(parsedTrip);
        setAppState(AppState.ITINERARY);
    } catch (e) {
      console.error(e);
      setError("Failed to generate itinerary. The destination might be outside India or the request could not be processed. Please try again with a different location within India.");
      setAppState(AppState.FORM);
    }
  };


  const renderContent = () => {
    switch (appState) {
      case AppState.LOADING:
        return <Spinner />;
      case AppState.FORM:
        return <TripForm onSubmit={generateItinerary} error={error} />;
      case AppState.ITINERARY:
        return tripData ? (
          <ItineraryDisplay 
            trip={tripData} 
            onBack={() => setAppState(AppState.FORM)}
            onSave={currentUser ? handleSaveTrip : () => setAppState(AppState.AUTH)}
            isSaved={currentUser ? savedTrips.some(trip => trip.title === tripData.title && trip.location === tripData.location) : false}
            isLoggedIn={!!currentUser}
          />
        ) : null;
      case AppState.AUTH:
        return <AuthModal onAuthSuccess={(user, trips) => { setCurrentUser(user); setSavedTrips(trips); setAppState(AppState.DASHBOARD); }} onBack={() => setAppState(AppState.HOME)} />;
      case AppState.DASHBOARD:
        return currentUser ? <Dashboard user={currentUser} savedTrips={savedTrips} onNewTrip={() => setAppState(AppState.FORM)} onDelete={handleDeleteTrip} onView={handleViewTrip}/> : null;
      case AppState.HOME:
      default:
        return (
          <>
            <Hero onStartPlanning={() => setAppState(AppState.FORM)} />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-800">
      <Header 
        currentUser={currentUser} 
        onLogin={() => setAppState(AppState.AUTH)} 
        onLogout={handleLogout} 
        onDashboard={() => setAppState(AppState.DASHBOARD)}
        onHome={() => setAppState(AppState.HOME)}
      />
      <main>
        {renderContent()}
      </main>
      <footer className="bg-stone-800 text-white p-6 text-center mt-12">
          <p>&copy; {new Date().getFullYear()} TripGenie. All rights reserved.</p>
          <p className="text-sm text-stone-400">Your AI Powered India Trip Planner</p>
      </footer>
    </div>
  );
};

export default App;
