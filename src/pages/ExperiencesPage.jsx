import { MapPin } from 'lucide-react';

const experiences = [
    { title: 'Desert Safari Adventure', location: 'Dubai', price: 85, image: 'https://images.unsplash.com/photo-1542317854-eea21ad4a8e6?w=800&q=80', tag: 'Adventure' },
    { title: 'Seine River Cruise', location: 'Paris', price: 45, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80', tag: 'Romantic' },
    { title: 'Mount Fuji Day Trip', location: 'Tokyo', price: 120, image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800&q=80', tag: 'Nature' },
    { title: 'Bali Temple Tour', location: 'Bali', price: 55, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', tag: 'Cultural' },
    { title: 'NYC Broadway Show', location: 'New York', price: 150, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80', tag: 'Entertainment' },
    { title: 'Bosphorus Sunset Cruise', location: 'Istanbul', price: 40, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80', tag: 'Scenic' },
];

export default function ExperiencesPage() {
    return (
        <div className="experiences-page">
            <div className="deals-hero">
                <span className="eyebrow">Beyond Your Stay</span>
                <h1>Unforgettable experiences</h1>
                <p>Curated tours, activities, and adventures at your destination.</p>
            </div>
            <div className="exp-grid">
                {experiences.map((e, i) => (
                    <div key={e.title} className="exp-card" data-reveal data-reveal-delay={i * 80}>
                        <img src={e.image} alt={e.title} loading="lazy" />
                        <span className="exp-tag">{e.tag}</span>
                        <div className="exp-info">
                            <h3>{e.title}</h3>
                            <p><MapPin size={13} /> {e.location}</p>
                            <div className="exp-foot">
                                <span className="exp-price">${e.price}</span>
                                <button className="btn-primary small">Book</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
