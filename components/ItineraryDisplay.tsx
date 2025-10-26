
import React, { useState, useMemo } from 'react';
import { Trip, LocationPoint } from '../types';

const MapComponent: React.FC<{ center: [number, number]; points: LocationPoint[] }> = ({ center, points }) => {
    const [selectedPoint, setSelectedPoint] = useState<LocationPoint | null>(null);

    const bounds = useMemo(() => {
        if (points.length === 0) return { minLat: center[0] - 0.1, maxLat: center[0] + 0.1, minLng: center[1] - 0.1, maxLng: center[1] + 0.1 };
        const latitudes = points.map(p => p.latitude);
        const longitudes = points.map(p => p.longitude);
        return {
            minLat: Math.min(...latitudes),
            maxLat: Math.max(...latitudes),
            minLng: Math.min(...longitudes),
            maxLng: Math.max(...longitudes),
        };
    }, [points, center]);

    const getPosition = (lat: number, lng: number) => {
        const padding = 0.1;
        const latRange = (bounds.maxLat - bounds.minLat) * (1 + 2 * padding);
        const lngRange = (bounds.maxLng - bounds.minLng) * (1 + 2 * padding);
        
        const top = 100 - ((lat - (bounds.minLat - latRange*padding/2)) / latRange) * 100;
        const left = ((lng - (bounds.minLng - lngRange*padding/2)) / lngRange) * 100;

        return { top: `${top}%`, left: `${left}%` };
    };

    return (
        <div className="relative w-full h-96 bg-stone-200 rounded-lg overflow-hidden border-4 border-white shadow-inner">
             <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage: "url('https://www.gstatic.com/earth/social/00_generic_facebook-001.jpg')"}}></div>
            {points.map((point, index) => {
                const { top, left } = getPosition(point.latitude, point.longitude);
                const color = point.type === 'hotel' ? 'bg-blue-500' : 'bg-amber-500';
                return (
                    <div
                        key={index}
                        className={`absolute w-4 h-4 rounded-full ${color} transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ring-2 ring-white hover:scale-150 transition-transform`}
                        style={{ top, left }}
                        onMouseEnter={() => setSelectedPoint(point)}
                        onMouseLeave={() => setSelectedPoint(null)}
                    ></div>
                );
            })}
             {selectedPoint && (
                <div className="absolute bottom-2 left-2 bg-white p-3 rounded-lg shadow-xl max-w-xs z-10">
                    <h4 className="font-bold text-md text-emerald-800">{selectedPoint.name}</h4>
                    <p className="text-sm text-stone-600">{selectedPoint.description}</p>
                    {selectedPoint.priceRange && <p className="text-sm font-semibold text-stone-700 mt-1">{selectedPoint.priceRange}</p>}
                </div>
            )}
        </div>
    );
};


const ItineraryDisplay: React.FC<{ trip: Trip; onBack: () => void; onSave: () => void; isSaved: boolean; isLoggedIn: boolean; }> = ({ trip, onBack, onSave, isSaved, isLoggedIn }) => {
    const mapPoints: LocationPoint[] = useMemo(() => [
        ...trip.hotels.map(h => ({ ...h, type: 'hotel' as const })),
        ...trip.hiddenGems.map(g => ({ ...g, type: 'gem' as const }))
    ], [trip]);

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/${trip.location}/1200/400)` }}>
                    <div className="h-full w-full bg-black/40 flex flex-col justify-end p-8">
                         <button onClick={onBack} className="absolute top-4 left-4 bg-white/80 text-stone-800 px-4 py-2 rounded-full hover:bg-white transition">&larr; Plan a New Trip</button>
                        <h1 className="text-4xl font-extrabold text-white">{trip.title}</h1>
                        <p className="text-xl text-stone-200">{trip.summary}</p>
                    </div>
                </div>

                <div className="p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">
                             <h2 className="text-3xl font-bold text-emerald-800 border-b-2 border-emerald-200 pb-2">Day-by-Day Itinerary</h2>
                            {trip.itinerary.map(day => (
                                <div key={day.day} className="flex gap-4">
                                    <div className="flex flex-col items-center">
                                        <div className="bg-emerald-700 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl">{day.day}</div>
                                        <div className="border-l-2 border-dashed border-emerald-300 h-full"></div>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-semibold text-stone-800">{day.title}</h3>
                                        <p className="text-stone-600 mt-2">{day.description}</p>
                                        <div className="mt-4 bg-stone-100 p-3 rounded-lg flex items-center">
                                           <span className="text-xl mr-2">🍽️</span> 
                                           <p className="text-stone-700"><span className="font-semibold">Meal Suggestion:</span> {day.mealSuggestion}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-emerald-800 border-b-2 border-emerald-200 pb-2 mb-4">Map View</h2>
                                <MapComponent center={[trip.latitude, trip.longitude]} points={mapPoints} />
                                <div className="flex items-center space-x-4 mt-2">
                                    <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div><span>Hotels</span></div>
                                    <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-amber-500 mr-2"></div><span>Hidden Gems</span></div>
                                </div>
                            </div>
                             <div>
                                <h3 className="text-2xl font-bold text-stone-800 mb-4">🏨 Suggested Hotels</h3>
                                <div className="space-y-4">
                                    {trip.hotels.map((hotel, i) => (
                                        <div key={i} className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                                            <h4 className="font-bold text-emerald-900">{hotel.name}</h4>
                                            <p className="text-sm text-stone-600">{hotel.description}</p>
                                            <p className="text-sm font-semibold text-stone-700 mt-1">{hotel.priceRange}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                             <div>
                                <h3 className="text-2xl font-bold text-stone-800 mb-4">💎 Hidden Gems</h3>
                                <div className="space-y-4">
                                    {trip.hiddenGems.map((gem, i) => (
                                        <div key={i} className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                                            <h4 className="font-bold text-emerald-900">{gem.name}</h4>
                                            <p className="text-sm text-stone-600">{gem.description}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                             {isLoggedIn && (
                                <button 
                                    onClick={onSave}
                                    disabled={isSaved}
                                    className="w-full py-3 px-6 rounded-lg shadow-sm text-lg font-medium text-white bg-amber-600 hover:bg-amber-700 disabled:bg-stone-400 disabled:cursor-not-allowed transition"
                                >
                                    {isSaved ? 'Trip Saved ✓' : 'Save This Trip'}
                                </button>
                            )}
                            {!isLoggedIn && (
                                 <button 
                                    onClick={onSave}
                                    className="w-full py-3 px-6 rounded-lg shadow-sm text-lg font-medium text-white bg-amber-600 hover:bg-amber-700 transition"
                                >
                                    Login to Save This Trip
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItineraryDisplay;
