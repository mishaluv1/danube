import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Calendar as CalendarIcon, Users, Sparkles, Minus, Plus, ChevronDown, Navigation } from 'lucide-react';
import { destinations } from '../data.js';
import DatePicker, { fmtDate, fmtDisplay } from './Calendar.jsx';

export default function HeroSearch({ onSearch }) {
    const [destination, setDestination] = useState('');
    const [dateRange, setDateRange] = useState({ start: null, end: null });
    const [calOpen, setCalOpen] = useState(false);
    const [guests, setGuests] = useState(2);
    const [rooms, setRooms] = useState(1);
    const [pickerOpen, setPickerOpen] = useState(false);
    const [destOpen, setDestOpen] = useState(false);
    const pickerRef = useRef(null);
    const destRef = useRef(null);

    const filteredDests = destinations.filter((d) =>
        d.name.toLowerCase().includes(destination.toLowerCase())
    );

    useEffect(() => {
        if (!pickerOpen) return;
        const handler = (e) => {
            if (pickerRef.current && !pickerRef.current.contains(e.target)) {
                setPickerOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [pickerOpen]);

    useEffect(() => {
        if (!destOpen) return;
        const handler = (e) => {
            if (destRef.current && !destRef.current.contains(e.target)) {
                setDestOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [destOpen]);

    const submit = () => {
        onSearch({
            destination,
            checkIn: fmtDate(dateRange.start),
            checkOut: fmtDate(dateRange.end),
            guests,
            rooms,
        });
    };

    const guestLabel = `${guests} Guest${guests > 1 ? 's' : ''} · ${rooms} Room${rooms > 1 ? 's' : ''}`;

    const Stepper = ({ label, sub, value, set, min, max }) => (
        <div className="stepper">
            <div className="stepper-info">
                <span className="stepper-label">{label}</span>
                <span className="stepper-sub">{sub}</span>
            </div>
            <div className="stepper-ctrl">
                <button
                    type="button"
                    className="stepper-btn"
                    onClick={() => set(Math.max(min, value - 1))}
                    disabled={value <= min}
                    aria-label={`Decrease ${label}`}
                >
                    <Minus size={16} />
                </button>
                <span className="stepper-value">{value}</span>
                <button
                    type="button"
                    className="stepper-btn"
                    onClick={() => set(Math.min(max, value + 1))}
                    disabled={value >= max}
                    aria-label={`Increase ${label}`}
                >
                    <Plus size={16} />
                </button>
            </div>
        </div>
    );

    return (
        <section className="hero">
            <div className="hero-bg-wrap">
                <div className="hero-bg" />
                <div className="hero-overlay" />
            </div>
            <div className="hero-content">
                <span className="hero-badge"><Sparkles size={14} /> #1 Rated Booking Platform 2026</span>
                <h1 className="hero-title">Find your next <span>extraordinary</span> stay</h1>
                <p className="hero-subtitle">Discover, compare, and book handpicked hotels, resorts, and villas across 190+ countries — with instant confirmation and best-price guarantee.</p>

                <div className="search-card">
                    <div className="search-field dest-field" ref={destRef}>
                        <MapPin size={18} className="field-icon" />
                        <div className="field-body">
                            <label>Destination</label>
                            <input
                                type="text"
                                placeholder="Where are you going?"
                                value={destination}
                                onChange={(e) => { setDestination(e.target.value); setDestOpen(true); }}
                                onFocus={() => setDestOpen(true)}
                                aria-expanded={destOpen}
                                aria-autocomplete="list"
                                aria-controls="dest-menu"
                            />
                        </div>
                        <Navigation size={16} className={`dest-caret ${destOpen ? 'open' : ''}`} />
                        {destOpen && filteredDests.length > 0 && (
                            <>
                                <div className="dest-backdrop" onClick={() => setDestOpen(false)} />
                                <ul className="dest-menu" id="dest-menu" role="listbox">
                                    {filteredDests.map((d) => (
                                        <li key={d.id} role="option" aria-selected={destination === d.name}>
                                            <button
                                                type="button"
                                                className={`dest-option ${destination === d.name ? 'active' : ''}`}
                                                onClick={() => { setDestination(d.name); setDestOpen(false); }}
                                            >
                                                <MapPin size={16} className="dest-option-icon" />
                                                <span className="dest-option-name">{d.name}</span>
                                                <span className="dest-option-count">{d.properties} stays · {d.country}</span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                    <div className="search-field date-field">
                        <CalendarIcon size={18} className="field-icon" />
                        <button
                            type="button"
                            className="date-trigger"
                            onClick={() => setCalOpen((o) => !o)}
                            onMouseDown={(e) => e.stopPropagation()}
                            aria-expanded={calOpen}
                        >
                            <span className="date-trigger-label">Check-in / Check-out</span>
                            <span className="date-trigger-value">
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
                    <div className="search-field guests-field" ref={pickerRef}>
                        <Users size={18} className="field-icon" />
                        <button
                            type="button"
                            className="guests-trigger"
                            onClick={() => setPickerOpen((o) => !o)}
                            aria-expanded={pickerOpen}
                        >
                            <span className="guests-trigger-label">Guests & Rooms</span>
                            <span className="guests-trigger-value">{guestLabel}</span>
                        </button>
                        <ChevronDown size={16} className={`guests-caret ${pickerOpen ? 'open' : ''}`} />
                        {pickerOpen && (
                            <>
                                <div className="guests-backdrop" onClick={() => setPickerOpen(false)} />
                                <div className="guests-popover">
                                    <Stepper label="Adults" sub="Ages 13+" value={guests} set={setGuests} min={1} max={10} />
                                    <div className="stepper-divider" />
                                    <Stepper label="Rooms" sub="Bedrooms needed" value={rooms} set={setRooms} min={1} max={6} />
                                    <button
                                        type="button"
                                        className="guests-done"
                                        onClick={() => setPickerOpen(false)}
                                    >
                                        Done
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                    <button className="search-btn" onClick={submit}>
                        <Search size={20} /> Search
                    </button>
                </div>

                <div className="hero-stats">
                    <div><strong>50K+</strong><span>Properties</span></div>
                    <div><strong>190+</strong><span>Countries</span></div>
                    <div><strong>2.4M</strong><span>Happy Guests</span></div>
                    <div><strong>4.9★</strong><span>Avg Rating</span></div>
                </div>
            </div>
        </section>
    );
}
