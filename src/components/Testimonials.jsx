import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data.js';

export default function Testimonials() {
    return (
        <section className="section testimonials">
            <div className="section-head" data-reveal>
                <div>
                    <span className="eyebrow">Guest Stories</span>
                    <h2>Loved by travelers worldwide</h2>
                </div>
                <span className="link-btn">
                    Read all reviews <Quote size={16} />
                </span>
            </div>

            <div className="test-grid">
                {testimonials.map((t, i) => (
                    <article className="test-card" key={t.id} data-reveal data-reveal-delay={i * 100}>
                        <div className="test-stars" aria-label={`${t.rating} out of 5 stars`}>
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                    key={i}
                                    size={16}
                                    fill={i < t.rating ? 'currentColor' : 'none'}
                                    strokeWidth={i < t.rating ? 0 : 2}
                                />
                            ))}
                        </div>
                        <p className="test-text">“{t.text}”</p>
                        <div className="test-author">
                            <span className="test-avatar">{t.avatar}</span>
                            <div>
                                <strong>{t.author}</strong>
                                <span>{t.role}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
