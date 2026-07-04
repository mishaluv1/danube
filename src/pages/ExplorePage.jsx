import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { amenityLabels } from '../data.js';
import { allAmenityKeys, propertyTypes, getAmenityIcon } from '../constants.js';
import HotelCard from '../components/HotelCard.jsx';
import CustomSelect from '../components/CustomSelect.jsx';
import { hotels } from '../data.js';

export default function ExplorePage({ initialSearch, onOpen, wishlist, onToggleWish }) {
    const [search, setSearch] = useState(initialSearch || {});
    const [priceMax, setPriceMax] = useState(1500);
    const [minRating, setMinRating] = useState(0);
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [selectedAmenities, setSelectedAmenities] = useState([]);
    const [sortBy, setSortBy] = useState('recommended');
    const [showFilters, setShowFilters] = useState(false);

    const filtered = useMemo(() => {
        let list = hotels.filter((h) => {
            if (search.destination && !h.location.toLowerCase().includes(search.destination.toLowerCase()) && !h.name.toLowerCase().includes(search.destination.toLowerCase())) return false;
            if (h.price > priceMax) return false;
            if (h.rating < minRating) return false;
            if (selectedTypes.length && !selectedTypes.includes(h.type)) return false;
            if (selectedAmenities.length && !selectedAmenities.every((a) => h.amenities.includes(a))) return false;
            return true;
        });
        if (sortBy === 'price-low') list = [...list].sort((a, b) => a.price - b.price);
        if (sortBy === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
        if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
        return list;
    }, [search, priceMax, minRating, selectedTypes, selectedAmenities, sortBy]);

    const toggle = (arr, setArr, val) => {
        setArr(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);
    };

    const activeCount = selectedTypes.length + selectedAmenities.length + (minRating > 0 ? 1 : 0) + (priceMax < 1500 ? 1 : 0);

    return (
        <div className="explore-page">
            <div className="explore-head">
                <h1>Explore stays</h1>
                <p>{filtered.length} properties found{search.destination ? ` in ${search.destination}` : ''}</p>
            </div>
            <div className="explore-layout">
                <div
                    className={`filter-backdrop ${showFilters ? 'open' : ''}`}
                    onClick={() => setShowFilters(false)}
                    aria-hidden={!showFilters}
                />
                <aside className={`filters ${showFilters ? 'open' : ''}`}>
                    <div className="filter-head">
                        <h3>Filters</h3>
                        <button className="filter-close" onClick={() => setShowFilters(false)} aria-label="Close filters">
                            <X size={20} />
                        </button>
                    </div>
                    <div className="filter-group">
                        <h4>Price / night</h4>
                        <input type="range" min="50" max="1500" step="10" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} />
                        <div className="range-labels"><span>$50</span><strong>Up to ${priceMax}</strong></div>
                    </div>
                    <div className="filter-group">
                        <h4>Guest Rating</h4>
                        <div className="rating-filter">
                            {[0, 3, 4, 4.5].map((r) => (
                                <button key={r} className={`chip ${minRating === r ? 'active' : ''}`} onClick={() => setMinRating(r)}>
                                    {r === 0 ? 'Any' : `${r}+ ★`}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="filter-group">
                        <h4>Property Type</h4>
                        <div className="chip-group">
                            {propertyTypes.map((t) => (
                                <button key={t} className={`chip ${selectedTypes.includes(t) ? 'active' : ''}`} onClick={() => toggle(selectedTypes, setSelectedTypes, t)}>{t}</button>
                            ))}
                        </div>
                    </div>
                    <div className="filter-group">
                        <h4>Amenities</h4>
                        <div className="amen-filter">
                            {allAmenityKeys.map((a) => {
                                const Icon = getAmenityIcon(a);
                                return (
                                    <button key={a} className={`amen-toggle ${selectedAmenities.includes(a) ? 'active' : ''}`} onClick={() => toggle(selectedAmenities, setSelectedAmenities, a)}>
                                        <Icon size={15} /> {amenityLabels[a]}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <button className="btn-primary full filter-apply" onClick={() => setShowFilters(false)}>
                        Show {filtered.length} stays
                    </button>
                </aside>
                <div className="results">
                    <div className="results-bar">
                        <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
                            <SlidersHorizontal size={16} /> Filters{activeCount > 0 && <span className="filter-count">{activeCount}</span>}
                        </button>
                        <CustomSelect
                            value={sortBy}
                            onChange={setSortBy}
                            className="sort-select-wrap"
                            options={[
                                { value: 'recommended', label: 'Recommended' },
                                { value: 'price-low', label: 'Price: Low to High' },
                                { value: 'price-high', label: 'Price: High to Low' },
                                { value: 'rating', label: 'Top Rated' },
                            ]}
                            ariaLabel="Sort results"
                        />
                    </div>
                    <div className="hotel-grid">
                        {filtered.map((h) => (
                            <HotelCard key={h.id} hotel={h} onOpen={onOpen} wishlist={wishlist} onToggleWish={onToggleWish} />
                        ))}
                    </div>
                    {filtered.length === 0 && (
                        <div className="empty-state">
                            <Search size={40} />
                            <h3>No properties match your filters</h3>
                            <p>Try adjusting your price range or removing some filters.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
