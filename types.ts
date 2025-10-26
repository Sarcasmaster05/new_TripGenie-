
export enum AppState {
    HOME,
    FORM,
    LOADING,
    ITINERARY,
    AUTH,
    DASHBOARD,
}

export interface LocationPoint {
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    type: 'hotel' | 'gem';
    priceRange?: string;
}

export interface ItineraryDay {
    day: number;
    title: string;
    description: string;
    mealSuggestion: string;
}

export interface Hotel {
    name: string;
    description: string;
    priceRange: string;
    latitude: number;
    longitude: number;
}

export interface HiddenGem {
    name: string;
    description: string;
    latitude: number;
    longitude: number;
}

export interface Trip {
    title: string;
    location: string;
    summary: string;
    latitude: number;
    longitude: number;
    itinerary: ItineraryDay[];
    hotels: Hotel[];
    hiddenGems: HiddenGem[];
}

export interface TripFormData {
    location: string;
    budget: string;
    days: string;
    companions: string;
    activities: string;
}

export interface User {
    email: string;
}
