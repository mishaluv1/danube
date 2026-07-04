import { ArrowRight } from 'lucide-react';
import { destinations } from '../data.js';

export default function DestinationsGrid({ onSelect }) {
    return (
        <section className="section">
            <div className="section-head" data-reveal>
                <div>
                    <span className="eyebrow">Trending Now</span>
                    <h2>Explore top destinations</h2>
                </div>
                <button className="link-btn">View all <ArrowRight size={16} /></button>
            </div>
            <div className="dest-grid">
                {destinations.map((d, i) => (
                    <button key={d.id} className="dest-card" data-reveal data-reveal-delay={i * 80} onClick={() => onSelect(d.id)}>
                        <img src={d.image} alt={d.name} loading="lazy" />
                        <span className="dest-tag">{d.tag}</span>
                        <div className="dest-info">
                            <h3>{d.name}</h3>
                            <p>{d.country} · {d.properties.toLocaleString()} stays</p>
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
}
