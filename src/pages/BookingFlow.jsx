import { useState } from 'react';
import {
    Check, Lock, ArrowRight, ArrowLeft, CreditCard, Calendar, Users, MapPin,
} from 'lucide-react';

export default function BookingFlow({ hotel, room, onComplete, onCancel }) {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        firstName: '', lastName: '', email: '', phone: '', requests: '',
        cardName: '', cardNumber: '', expiry: '', cvc: '',
    });
    const nights = 3;
    const subtotal = room ? room.price * nights : hotel.price * nights;
    const taxes = Math.round(subtotal * 0.12);
    const total = subtotal + taxes;

    const set = (k, v) => setForm({ ...form, [k]: v });
    const valid1 = form.firstName && form.lastName && form.email && form.phone;
    const valid2 = form.cardName && form.cardNumber.length >= 12 && form.expiry && form.cvc.length >= 3;

    return (
        <div className="booking-flow">
            <div className="booking-container">
                <div className="booking-steps">
                    <div className={`step ${step >= 1 ? 'active' : ''}`}><span>1</span> Guest Details</div>
                    <div className={`step ${step >= 2 ? 'active' : ''}`}><span>2</span> Payment</div>
                    <div className={`step ${step >= 3 ? 'active' : ''}`}><span>3</span> Confirmation</div>
                </div>

                <div className="booking-grid">
                    <div className="booking-form-area">
                        {step === 1 && (
                            <div className="form-section">
                                <h2>Guest Information</h2>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>First Name</label>
                                        <input value={form.firstName} onChange={(e) => set('firstName', e.target.value)} placeholder="John" />
                                    </div>
                                    <div className="form-field">
                                        <label>Last Name</label>
                                        <input value={form.lastName} onChange={(e) => set('lastName', e.target.value)} placeholder="Doe" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Email</label>
                                        <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="john@example.com" />
                                    </div>
                                    <div className="form-field">
                                        <label>Phone</label>
                                        <input value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+1 234 567 890" />
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Special Requests (optional)</label>
                                    <textarea rows="3" value={form.requests} onChange={(e) => set('requests', e.target.value)} placeholder="Late check-in, high floor, etc." />
                                </div>
                                <div className="form-actions">
                                    <button className="btn-ghost" onClick={onCancel}>Cancel</button>
                                    <button className="btn-primary" disabled={!valid1} onClick={() => setStep(2)}>Continue to Payment <ArrowRight size={16} /></button>
                                </div>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="form-section">
                                <h2>Payment Details</h2>
                                <div className="payment-badges">
                                    <span><CreditCard size={16} /> Visa</span>
                                    <span><CreditCard size={16} /> Mastercard</span>
                                    <span><CreditCard size={16} /> Amex</span>
                                    <span><Lock size={14} /> 256-bit SSL</span>
                                </div>
                                <div className="form-field">
                                    <label>Cardholder Name</label>
                                    <input value={form.cardName} onChange={(e) => set('cardName', e.target.value)} placeholder="John Doe" />
                                </div>
                                <div className="form-field">
                                    <label>Card Number</label>
                                    <input value={form.cardNumber} onChange={(e) => set('cardNumber', e.target.value.replace(/[^0-9 ]/g, ''))} placeholder="4242 4242 4242 4242" maxLength="19" />
                                </div>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Expiry</label>
                                        <input value={form.expiry} onChange={(e) => set('expiry', e.target.value)} placeholder="MM/YY" maxLength="5" />
                                    </div>
                                    <div className="form-field">
                                        <label>CVC</label>
                                        <input value={form.cvc} onChange={(e) => set('cvc', e.target.value.replace(/[^0-9]/g, ''))} placeholder="123" maxLength="4" />
                                    </div>
                                </div>
                                <div className="form-actions">
                                    <button className="btn-ghost" onClick={() => setStep(1)}><ArrowLeft size={16} /> Back</button>
                                    <button className="btn-primary" disabled={!valid2} onClick={() => setStep(3)}>Pay {hotel.currency}{total} <Lock size={15} /></button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="form-section confirm-section">
                                <div className="confirm-icon"><Check size={48} /></div>
                                <h2>Booking Confirmed!</h2>
                                <p>Your reservation at {hotel.name} is confirmed. A confirmation email has been sent to {form.email || 'your email'}.</p>
                                <div className="confirm-ref">Booking Ref: <strong>DS-{Math.random().toString(36).slice(2, 8).toUpperCase()}</strong></div>
                                <button className="btn-primary full" onClick={onComplete}>View My Trips</button>
                            </div>
                        )}
                    </div>

                    <aside className="booking-summary">
                        <div className="summary-card">
                            <img src={hotel.image} alt={hotel.name} />
                            <div className="summary-body">
                                <h3>{hotel.name}</h3>
                                <p className="hotel-loc"><MapPin size={13} /> {hotel.location}</p>
                                {room && (
                                    <div className="summary-room">
                                        <strong>{room.name}</strong>
                                        <span>{room.size} · {room.beds}</span>
                                    </div>
                                )}
                                <div className="summary-dates">
                                    <div><Calendar size={14} /> Check-in: Today</div>
                                    <div><Calendar size={14} /> Check-out: +{nights} nights</div>
                                    <div><Users size={14} /> 2 guests</div>
                                </div>
                                <div className="summary-prices">
                                    <div className="price-line"><span>{hotel.currency}{room ? room.price : hotel.price} × {nights} nights</span><span>{hotel.currency}{subtotal}</span></div>
                                    <div className="price-line"><span>Taxes & fees (12%)</span><span>{hotel.currency}{taxes}</span></div>
                                    <div className="price-line total"><span>Total</span><strong>{hotel.currency}{total}</strong></div>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
