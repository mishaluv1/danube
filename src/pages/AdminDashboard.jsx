import { useState } from 'react';
import {
    TrendingUp, CalendarCheck, User, Star, LayoutDashboard,
    Award, Globe, CreditCard,
} from 'lucide-react';
import { hotels } from '../data.js';
import CustomSelect from '../components/CustomSelect.jsx';

const stats = [
    { label: 'Total Revenue', value: '$284,920', change: '+12.5%', icon: TrendingUp, color: 'green' },
    { label: 'Bookings', value: '1,847', change: '+8.2%', icon: CalendarCheck, color: 'blue' },
    { label: 'Active Users', value: '12,340', change: '+15.3%', icon: User, color: 'purple' },
    { label: 'Avg Rating', value: '4.9', change: '+0.2', icon: Star, color: 'gold' },
];

const recentBookings = [
    { id: 'DS-A8K2F', guest: 'Sarah Mitchell', hotel: 'Burj Aurora Resort', date: 'Jul 4', amount: '$1,260', status: 'Confirmed' },
    { id: 'DS-B9L3G', guest: 'James Kim', hotel: 'Seine Grand Palace', date: 'Jul 3', amount: '$760', status: 'Confirmed' },
    { id: 'DS-C0M4H', guest: 'Aisha Rahman', hotel: 'Ubud Jungle Retreat', date: 'Jul 3', amount: '$480', status: 'Pending' },
    { id: 'DS-D1N5I', guest: 'Liam Patel', hotel: 'Manhattan Sky Hotel', date: 'Jul 2', amount: '$1,050', status: 'Confirmed' },
    { id: 'DS-E2O6J', guest: 'Emma Chen', hotel: 'Sakura Tower Tokyo', date: 'Jul 2', amount: '$580', status: 'Cancelled' },
];

const chartData = [40, 65, 50, 80, 72, 95, 88, 110, 92, 125, 118, 140];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const quickActions = [
    { icon: CalendarCheck, label: 'Manage Bookings' },
    { icon: User, label: 'Manage Users' },
    { icon: Award, label: 'Promotions' },
    { icon: Globe, label: 'Property Listings' },
    { icon: CreditCard, label: 'Payment Settings' },
];

export default function AdminDashboard() {
    const [period, setPeriod] = useState('12');
    return (
        <div className="admin-page">
            <div className="admin-head">
                <div>
                    <h1>Dashboard</h1>
                    <p>Welcome back, Admin. Here's what's happening today.</p>
                </div>
                <button className="btn-primary small"><LayoutDashboard size={16} /> Export Report</button>
            </div>

            <div className="stats-grid">
                {stats.map((s) => (
                    <div key={s.label} className={`stat-card ${s.color}`}>
                        <div className="stat-icon"><s.icon size={22} /></div>
                        <div className="stat-info">
                            <span className="stat-label">{s.label}</span>
                            <div className="stat-value-row">
                                <strong>{s.value}</strong>
                                <span className="stat-change">{s.change}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="admin-grid">
                <div className="chart-card">
                    <div className="chart-head">
                        <h3>Revenue Overview</h3>
                        <CustomSelect
                            value={period}
                            onChange={setPeriod}
                            className="sort-select-wrap"
                            options={[
                                { value: '12', label: 'Last 12 months' },
                                { value: '6', label: 'Last 6 months' },
                            ]}
                            ariaLabel="Revenue period"
                        />
                    </div>
                    <div className="chart-bars">
                        {chartData.map((v, i) => (
                            <div key={i} className="chart-bar" style={{ height: `${(v / 140) * 100}%` }}>
                                <span className="bar-tooltip">${v}k</span>
                            </div>
                        ))}
                    </div>
                    <div className="chart-labels">
                        {months.map((m) => <span key={m}>{m}</span>)}
                    </div>
                </div>

                <div className="recent-card">
                    <h3>Recent Bookings</h3>
                    <div className="booking-table">
                        {recentBookings.map((b) => (
                            <div key={b.id} className="booking-row">
                                <div className="booking-guest">
                                    <div className="guest-avatar">{b.guest.split(' ').map((n) => n[0]).join('')}</div>
                                    <div>
                                        <strong>{b.guest}</strong>
                                        <span>{b.hotel}</span>
                                    </div>
                                </div>
                                <div className="booking-meta">
                                    <span>{b.date}</span>
                                    <strong>{b.amount}</strong>
                                </div>
                                <span className={`status-pill ${b.status.toLowerCase()}`}>{b.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="admin-bottom">
                <div className="top-hotels-card">
                    <h3>Top Performing Properties</h3>
                    {hotels.slice(0, 5).map((h, i) => (
                        <div key={h.id} className="top-hotel-row">
                            <span className="rank">{i + 1}</span>
                            <img src={h.image} alt="" />
                            <div className="top-hotel-info">
                                <strong>{h.name}</strong>
                                <span>{h.location}</span>
                            </div>
                            <div className="top-hotel-stats">
                                <span>{h.reviews.toLocaleString()} bookings</span>
                                <strong>{h.currency}{(h.price * 30).toLocaleString()}</strong>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="quick-actions-card">
                    <h3>Quick Actions</h3>
                    {quickActions.map((a) => (
                        <button key={a.label} className="action-btn"><a.icon size={18} /> {a.label}</button>
                    ))}
                </div>
            </div>
        </div>
    );
}
