import { hotels } from '../data.js';
import HotelCard from './HotelCard.jsx';

export default function FeaturedHotels({ onOpen, wishlist, onToggleWish }) {
    const featured = hotels.slice(0, 4);
    return (
        <section className="section">
            <div className="section-head" data-reveal>
                <div>
                    <span className="eyebrow">Handpicked For You</span>
                    <h2>Featured stays</h2>
                </div>
            </div>
            <div className="hotel-grid">
                {featured.map((h, i) => (
                    <div key={h.id} data-reveal data-reveal-delay={i * 90}>
                        <HotelCard hotel={h} onOpen={onOpen} wishlist={wishlist} onToggleWish={onToggleWish} />
                    </div>
                ))}
            </div>
        </section>
    );
}
