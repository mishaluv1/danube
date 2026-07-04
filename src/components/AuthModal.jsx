import { useState } from 'react';
import { X, Check } from 'lucide-react';

export default function AuthModal({ onClose }) {
    const [mode, setMode] = useState('login');
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}><X size={20} /></button>
                <div className="auth-visual">
                    <span className="logo-mark big">◆</span>
                    <h2>Welcome to Danube Stays</h2>
                    <p>Unlock member-only rates, manage bookings, and earn rewards on every stay.</p>
                    <ul className="auth-perks">
                        <li><Check size={15} /> Exclusive member pricing</li>
                        <li><Check size={15} /> Free cancellation benefits</li>
                        <li><Check size={15} /> Earn loyalty points</li>
                    </ul>
                </div>
                <div className="auth-form">
                    <div className="auth-tabs">
                        <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
                        <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Sign Up</button>
                    </div>
                    {mode === 'login' ? (
                        <div className="auth-fields">
                            <div className="form-field">
                                <label>Email</label>
                                <input type="email" placeholder="you@example.com" />
                            </div>
                            <div className="form-field">
                                <label>Password</label>
                                <input type="password" placeholder="••••••••" />
                            </div>
                            <button className="btn-primary full" onClick={onClose}>Sign In</button>
                            <p className="auth-switch">No account? <button onClick={() => setMode('signup')}>Create one</button></p>
                        </div>
                    ) : (
                        <div className="auth-fields">
                            <div className="form-row">
                                <div className="form-field"><label>First Name</label><input placeholder="John" /></div>
                                <div className="form-field"><label>Last Name</label><input placeholder="Doe" /></div>
                            </div>
                            <div className="form-field"><label>Email</label><input type="email" placeholder="you@example.com" /></div>
                            <div className="form-field"><label>Password</label><input type="password" placeholder="••••••••" /></div>
                            <button className="btn-primary full" onClick={onClose}>Create Account</button>
                            <p className="auth-switch">Have an account? <button onClick={() => setMode('login')}>Sign in</button></p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
