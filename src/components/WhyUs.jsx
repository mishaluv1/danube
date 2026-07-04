import { Shield, Clock, Award, TrendingUp } from 'lucide-react';

const features = [
    { icon: Shield, title: 'Secure Payments', desc: '256-bit encrypted checkout with PCI-DSS compliance.' },
    { icon: Clock, title: 'Instant Confirmation', desc: 'Book in seconds with real-time availability.' },
    { icon: Award, title: 'Best Price Guarantee', desc: 'Found it cheaper? We\'ll match the price.' },
    { icon: TrendingUp, title: 'Loyalty Rewards', desc: 'Earn points on every stay and redeem for free nights.' },
];

export default function WhyUs() {
    return (
        <section className="section why">
            <div className="why-grid">
                {features.map((f, i) => (
                    <div key={f.title} className="why-card" data-reveal data-reveal-delay={i * 90}>
                        <div className="why-icon"><f.icon size={24} /></div>
                        <h3>{f.title}</h3>
                        <p>{f.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
