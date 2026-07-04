import HeroSearch from '../components/HeroSearch.jsx';
import DestinationsGrid from '../components/DestinationsGrid.jsx';
import FeaturedHotels from '../components/FeaturedHotels.jsx';
import WhyUs from '../components/WhyUs.jsx';
import Testimonials from '../components/Testimonials.jsx';
import LoyaltyBand from '../components/LoyaltyBand.jsx';
import { destinations } from '../data.js';

export default function HomePage({ onSearch, onSelectDestination, onOpenHotel, wishlist, onToggleWish }) {
    const handleSelectDestination = (destId) => {
        const dest = destinations.find((x) => x.id === destId);
        onSelectDestination(dest ? dest.name : '');
    };

    return (
        <>
            <HeroSearch onSearch={onSearch} />
            <DestinationsGrid onSelect={handleSelectDestination} />
            <FeaturedHotels onOpen={onOpenHotel} wishlist={wishlist} onToggleWish={onToggleWish} />
            <WhyUs />
            <Testimonials />
            <LoyaltyBand />
        </>
    );
}
