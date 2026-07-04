import { useState } from 'react';
import {
    Star, MapPin, Heart, ArrowLeft, Check, Lock, Map, Calendar as CalendarIcon,
} from 'lucide-react';
import { amenityLabels, reviews } from '../data.js';
import { getAmenityIcon } from '../constants.js';
import CustomSelect from '../components/CustomSelect.jsx';
import DatePicker, { fmtDate, fmtDisplay } from '../components/Calendar.jsx';

export default function HotelDetail({ hotel, onBack, onBook, wishlist, onToggleWish }) {
    const [activeImg, setActiveImg] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [tab, setTab] = useState('overview');
    const [dateRange, setDateRange] = useState({ start: null, end: null });
    const [calOpen, setCalOpen] = useState(false);
    const [guests, setGuests] = useState('2 adults · 1 room');
    const hotelReviews = reviews.filter((r) => r.hotelId === hotel.id);
    const wished = wishlist.includes(hotel.id);

    return (
        <div className="detail-page">
            <button className="back-btn" onClick={onBack}><ArrowLeft size={18} /> Back to results</button>
            <div className="gallery">
                <div className="gallery-main">
                    <img src={hotel.gallery[activeImg]} alt={hotel.name} />
                </div>
                <div className="gallery-thumbs">
                    {hotel.gallery.map((g, i) => (
                        <button key={i} className={`thumb ${activeImg === i ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                            <img src={g} alt="" loading="lazy" />
                        </button>
                    ))}
                </div>
            </div>

            <div className="detail-layout">
                <div className="detail-main">
                    <div className="detail-head">
                        <div>
                            <span className="hotel-badge">{hotel.badge}</span>
                            <h1>{hotel.name}</h1>
                            <p className="hotel-loc"><MapPin size={15} /> {hotel.location}</p>
                        </div>
                        <div className="detail-rating">
                            <div className="rating-box"><Star size={16} fill="currentColor" /> {hotel.rating}</div>
                            <span>{hotel.reviews.toLocaleString()} reviews</span>
                        </div>
                    </div>

                    <div className="amen-row">
                        {hotel.amenities.map((a) => {
                            const Icon = getAmenityIcon(a);
                            return <span key={a} className="amen-pill"><Icon size={15} /> {amenityLabels[a]}</span>;
                        })}
                    </div>

                    <div className="tabs">
                        <button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>Overview</button>
                        <button className={tab === 'rooms' ? 'active' : ''} onClick={() => setTab('rooms')}>Rooms</button>
                        <button className={tab === 'reviews' ? 'active' : ''} onClick={() => setTab('reviews')}>Reviews</button>
                        <button className={tab === 'location' ? 'active' : ''} onClick={() => setTab('location')}>Location</button>
                    </div>

                    {tab === 'overview' && (
                        <div className="tab-content">
                            <p className="detail-desc">{hotel.description}</p>
                            <div className="highlights">
                                <h3>What guests love</h3>
                                <div className="highlights-grid">
                                    <div className="highlight"><Check size={16} /> Exceptional cleanliness</div>
                                    <div className="highlight"><Check size={16} /> Prime central location</div>
                                    <div className="highlight"><Check size={16} /> Outstanding staff service</div>
                                    <div className="highlight"><Check size={16} /> Premium amenities</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {tab === 'rooms' && (
                        <div className="tab-content rooms-list">
                            {hotel.rooms.map((room) => (
                                <div key={room.id} className={`room-card ${selectedRoom?.id === room.id ? 'selected' : ''}`}>
                                    <img src={room.image} alt={room.name} loading="lazy" />
                                    <div className="room-info">
                                        <h3>{room.name}</h3>
                                        <p>{room.size} · {room.beds} · Up to {room.guests} guests</p>
                                        <div className="room-features">
                                            <span><Check size={13} /> Free cancellation</span>
                                            <span><Check size={13} /> Breakfast included</span>
                                        </div>
                                    </div>
                                    <div className="room-action">
                                        <div className="room-price">{hotel.currency}{room.price}<span>/night</span></div>
                                        <button className="btn-primary small" onClick={() => { setSelectedRoom(room); }}>
                                            {selectedRoom?.id === room.id ? 'Selected' : 'Select'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {tab === 'reviews' && (
                        <div className="tab-content reviews-list">
                            <div className="reviews-summary">
                                <div className="big-rating">{hotel.rating}<span>/5</span></div>
                                <div className="rating-bars">
                                    {[5, 4, 3, 2, 1].map((s) => (
                                        <div key={s} className="rating-bar-row">
                                            <span>{s}★</span>
                                            <div className="bar"><div className="bar-fill" style={{ width: `${s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : 1}%` }} /></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {hotelReviews.map((r) => (
                                <div key={r.id} className="review-card">
                                    <div className="review-avatar">{r.avatar}</div>
                                    <div className="review-body">
                                        <div className="review-top">
                                            <strong>{r.author}</strong>
                                            <span className="review-stars">{'★'.repeat(r.rating)}</span>
                                        </div>
                                        <span className="review-date">{r.date}</span>
                                        <p>{r.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {tab === 'location' && (
                        <div className="tab-content location-tab">
                            <div className="map-placeholder">
                                <Map size={48} />
                                <h3>{hotel.location}</h3>
                                <p>Interactive map integration ready (Google Maps / Mapbox API)</p>
                                <div className="map-pin"><MapPin size={20} /> {hotel.name}</div>
                            </div>
                        </div>
                    )}
                </div>

                <aside className="booking-widget">
                    <div className="widget-card">
                        <div className="widget-price">
                            <span className="from">from</span>
                            <span className="big-price">{hotel.currency}{selectedRoom ? selectedRoom.price : hotel.price}</span>
                            <span className="per">/ night</span>
                        </div>
                        <div className="widget-fields">
                            <div className="widget-field date-widget-field">
                                <label>Dates</label>
                                <button
                                    type="button"
                                    className="widget-date-trigger"
                                    onClick={() => setCalOpen((o) => !o)}
                                    aria-expanded={calOpen}
                                >
                                    <CalendarIcon size={15} />
                                    <span>
                                        {dateRange.start
                                            ? dateRange.end
                                                ? `${fmtDisplay(dateRange.start)} → ${fmtDisplay(dateRange.end)}`
                                                : fmtDisplay(dateRange.start)
                                            : 'Add dates'}
                                    </span>
                                </button>
                                {calOpen && (
                                    <DatePicker
                                        value={dateRange}
                                        onChange={setDateRange}
                                        onClose={() => setCalOpen(false)}
                                    />
                                )}
                            </div>
                            <div className="widget-field">
                                <label>Guests</label>
                                <CustomSelect
                                    value={guests}
                                    onChange={setGuests}
                                    options={[
                                        { value: '2 adults · 1 room', label: '2 adults · 1 room' },
                                        { value: '4 adults · 2 rooms', label: '4 adults · 2 rooms' },
                                        { value: '6 adults · 3 rooms', label: '6 adults · 3 rooms' },
                                    ]}
                                    ariaLabel="Guests"
                                />
                            </div>
                        </div>
                        <button className="btn-primary full" onClick={() => onBook(hotel, selectedRoom)} disabled={!selectedRoom}>
                            {selectedRoom ? 'Reserve Now' : 'Select a room'}
                        </button>
                        <p className="widget-note"><Lock size={13} /> You won't be charged yet</p>
                        <div className="widget-perks">
                            <div><Check size={14} /> Free cancellation 48h</div>
                            <div><Check size={14} /> No prepayment</div>
                            <div><Check size={14} /> Best price guarantee</div>
                        </div>
                    </div>
                    <button className={`wish-btn-large ${wished ? 'active' : ''}`} onClick={() => onToggleWish(hotel.id)}>
                        <Heart size={18} fill={wished ? 'currentColor' : 'none'} /> {wished ? 'Saved to wishlist' : 'Save to wishlist'}
                    </button>
                </aside>
            </div>
        </div>
    );
}
