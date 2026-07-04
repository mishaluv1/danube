import { Heart, Star, MapPin } from 'lucide-react';
import { hotels } from '../data.js';
import HotelCard from '../components/HotelCard.jsx';

export default function DealsPage({ onOpen, wishlist, onToggleWish }) {
    const deals = hotels.map((h) => ({ ...h, originalPrice: Math.round(h.price * 1.35), discount: 26 }));
    return (
        <div className="deals-page">
            <div className="deals-hero">
                <span className="eyebrow">Limited Time</span>
                <h1>Exclusive deals & offers</h1>
                <p>Save up to 40% on premium stays. Members get an extra 10% off.</p>
            </div>
            <div className="hotel-grid">
                {deals.map((h, i) => (
                    <div key={h.id} className="hotel-card deal" data-reveal data-reveal-delay={i * 80}>
                        <div className="hotel-img-wrap">
                            <img src={h.image} alt={h.name} loading="lazy" />
                            <span className="hotel-badge discount">-{h.discount}%</span>
                            <button className={`wish-btn ${wishlist.includes(h.id) ? 'active' : ''}`} onClick={() => onToggleWish(h.id)}>
                                <Heart size={18} fill={wishlist.includes(h.id) ? 'currentColor' : 'none'} />
                            </button>
                        </div>
                        <div className="hotel-body" onClick={() => onOpen(h)}>
                            <div className="hotel-top">
                                <div><h3>{h.name}</h3><p className="hotel-loc"><MapPin size={13} /> {h.location}</p></div>
                                <div className="hotel-rating"><Star size={14} fill="currentColor" /><span>{h.rating}</span></div>
                            </div>
                            <div className="deal-prices">
                                <span className="orig-price">{h.currency}{h.originalPrice}</span>
                                <span className="deal-price">{h.currency}{h.price}</span>
                                <span className="per">/ night</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
