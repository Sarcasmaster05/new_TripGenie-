
import React from 'react';
import { User, Trip } from '../types';

interface DashboardProps {
    user: User;
    savedTrips: Trip[];
    onNewTrip: () => void;
    onDelete: (trip: Trip) => void;
    onView: (trip: Trip) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, savedTrips, onNewTrip, onDelete, onView }) => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex justify-between items-center mb-8">
                 <h1 className="text-3xl md:text-4xl font-bold text-stone-800">My Saved Trips</h1>
                <button onClick={onNewTrip} className="px-6 py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg shadow-md transform hover:scale-105 transition">
                    + Plan New Trip
                </button>
            </div>

            {savedTrips.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-lg shadow-md">
                    <svg className="mx-auto h-12 w-12 text-stone-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z" />
                    </svg>
                    <h3 className="mt-2 text-xl font-medium text-stone-900">No saved trips</h3>
                    <p className="mt-1 text-stone-500">Start planning your next adventure to see it here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {savedTrips.map((trip, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
                             <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/${trip.location}/400/300)` }}></div>
                             <div className="p-6">
                                <h3 className="text-xl font-bold text-emerald-800">{trip.title}</h3>
                                <p className="text-stone-600 mt-1">{trip.summary}</p>
                                <div className="mt-6 flex justify-between items-center">
                                    <button onClick={() => onView(trip)} className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition">View Itinerary</button>
                                     <button onClick={() => { if(window.confirm('Are you sure you want to delete this trip?')) onDelete(trip) }} className="text-red-500 hover:text-red-700 font-medium transition">
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
