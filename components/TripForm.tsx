
import React, { useState } from 'react';
import { TripFormData } from '../types';

interface TripFormProps {
    onSubmit: (formData: TripFormData) => void;
    error: string | null;
}

const TripForm: React.FC<TripFormProps> = ({ onSubmit, error }) => {
    const [formData, setFormData] = useState<TripFormData>({
        location: '',
        budget: '',
        days: '',
        companions: 'Solo',
        activities: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!formData.location || !formData.budget || !formData.days || !formData.activities) {
            alert("Please fill out all fields.");
            return;
        }
        onSubmit(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-100 p-4">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 md:p-12 transform transition-all duration-500">
                <h2 className="text-3xl font-bold text-emerald-800 mb-2">Plan Your Indian Adventure</h2>
                <p className="text-stone-600 mb-8">Tell us your travel dreams, and we'll craft the perfect itinerary.</p>
                
                {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="location" className="block text-lg font-medium text-stone-700">Destination in India</label>
                        <input type="text" name="location" id="location" value={formData.location} onChange={handleChange} placeholder="e.g., Jaipur, Kerala, Ladakh" className="mt-1 block w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="budget" className="block text-lg font-medium text-stone-700">Budget (per person)</label>
                            <input type="text" name="budget" id="budget" value={formData.budget} onChange={handleChange} placeholder="e.g., ₹20,000" className="mt-1 block w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                        </div>
                        <div>
                            <label htmlFor="days" className="block text-lg font-medium text-stone-700">Number of Days</label>
                            <input type="number" name="days" id="days" min="1" value={formData.days} onChange={handleChange} placeholder="e.g., 7" className="mt-1 block w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="companions" className="block text-lg font-medium text-stone-700">Who are you traveling with?</label>
                        <select name="companions" id="companions" value={formData.companions} onChange={handleChange} className="mt-1 block w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500">
                            <option>Solo</option>
                            <option>Partner</option>
                            <option>Family</option>
                            <option>Friends</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="activities" className="block text-lg font-medium text-stone-700">What do you want to do?</label>
                        <textarea name="activities" id="activities" rows={3} value={formData.activities} onChange={handleChange} placeholder="e.g., Visit historical forts, relax on beaches, go trekking, explore local food" className="mt-1 block w-full px-4 py-3 bg-stone-50 border border-stone-300 rounded-lg shadow-sm focus:outline-none focus:ring-emerald-500 focus:border-emerald-500" required></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full py-4 px-6 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white bg-emerald-700 hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-transform transform hover:scale-105">
                            Generate My Itinerary
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TripForm;
