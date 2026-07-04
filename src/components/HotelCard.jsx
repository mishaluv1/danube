import { Star, Heart, MapPin } from 'lucide-react';
import { getAmenityIcon } from '../constants.js';
import { amenityLabels } from '../data.js';

export default function HotelCard({ hotel, onOpen, wishlist, onToggleWish }) {
    const wished = wishlist.includes(hotel.id);
    return (
        <div className="hotel-card">
            <div className="hotel-img-wrap">
                <img src={hotel.image} alt={hotel.name} loading="lazy" />
                {hotel.badge && <span className="hotel-badge">{hotel.badge}</span>}
                <button
                    className={`wish-btn ${wished ? 'active' : ''}`}
                    onClick={() => onToggleWish(hotel.id)}
                    aria-label="Save"
                >
                    <Heart size={18} fill={wished ? 'currentColor' : 'none'} />
                </button>
            </div>
            <div className="hotel-body" onClick={() => onOpen(hotel)}>
                <div className="hotel-top">
                    <div>
                        <h3>{hotel.name}</h3>
                        <p className="hotel-loc"><MapPin size={13} /> {hotel.location}</p>
                    </div>
                    <div className="hotel-rating">
                        <Star size={14} fill="currentColor" />
                        <span>{hotel.rating}</span>
                    </div>
                </div>
                <div className="hotel-amenities">
                    {hotel.amenities.slice(0, 4).map((a) => {
                        const Icon = getAmenityIcon(a);
                        return <span key={a} className="amen-chip" title={amenityLabels[a]}><Icon size={13} /></span>;
                    })}
                    {hotel.amenities.length > 4 && <span className="amen-more">+{hotel.amenities.length - 4}</span>}
                </div>
                <div className="hotel-foot">
                    <div className="hotel-reviews">{hotel.reviews.toLocaleString()} reviews</div>
                    <div className="hotel-price">
                        <span className="from">from</span>
                        <span className="price">{hotel.currency}{hotel.price}</span>
                        <span className="per">/ night</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
