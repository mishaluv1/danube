import {
    Wifi, Waves, Dumbbell, Car, UtensilsCrossed, Wine,
    Sparkles, ConciergeBell,
} from 'lucide-react';
import { amenityLabels } from './data.js';

// Icon mapping for each amenity key
export const amenityIcons = {
    wifi: Wifi,
    pool: Waves,
    spa: Sparkles,
    gym: Dumbbell,
    parking: Car,
    restaurant: UtensilsCrossed,
    bar: Wine,
    beach: Waves,
    concierge: ConciergeBell,
};

// Convenience: get an icon component for an amenity, falling back to Sparkles
export const getAmenityIcon = (key) => amenityIcons[key] || Sparkles;

// Array of all amenity keys (useful for filter UIs)
export const allAmenityKeys = Object.keys(amenityLabels);

// Property types used across the app
export const propertyTypes = ['Hotel', 'Resort', 'Villa'];

// Navigation items shared between header and footer
export const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'explore', label: 'Explore' },
    { id: 'deals', label: 'Deals' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'admin', label: 'Dashboard' },
];
