import { useState } from 'react';
import { Gift, Check, Sparkles, Crown } from 'lucide-react';

const perks = [
    { icon: Crown, text: 'Earn 10 points for every $1 spent' },
    { icon: Gift, text: 'Member-only flash deals & room upgrades' },
    { icon: Sparkles, text: 'Free late checkout & priority support' },
];

const stats = [
    { value: '2.4M+', label: 'Active members' },
    { value: '$18M', label: 'Rewards redeemed' },
    { value: '190', label: 'Countries covered' },
];

export default function LoyaltyBand() {
    const [email, setEmail] = useState('');
    const [done, setDone] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setDone(true);
        setEmail('');
        setTimeout(() => setDone(false), 3500);
    };

    return (
        <section className="loyalty-band" data-reveal>
            <div className="loyalty-card">
                <div>
                    <h2>Join Danube Rewards — travel smarter</h2>
                    <p>
                        Unlock exclusive member rates, earn points on every stay, and redeem
                        them for free nights across 190+ countries. It’s free to join.
                    </p>

                    <div className="loyalty-perks">
                        {perks.map((p) => (
                            <div key={p.text}>
                                <p.icon size={18} />
                                <span>{p.text}</span>
                            </div>
                        ))}
                    </div>

                    <form className="loyalty-form" onSubmit={submit}>
                        <input
                            type="email"
                            placeholder="Enter your email to join"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-label="Email address"
                            required
                        />
                        <button type="submit">
                            {done ? <Check size={16} /> : null}
                            {done ? 'Joined!' : 'Join Free'}
                        </button>
                    </form>
                </div>

                <div className="loyalty-visual">
                    {stats.map((s) => (
                        <div className="loyalty-stat" key={s.label}>
                            <strong>{s.value}</strong>
                            <span>{s.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
