import { useState } from 'react';
import {
    Menu, X, Heart, Bell, Moon, Sun, LogIn,
    Home, Compass, Tag, Map, LayoutDashboard,
} from 'lucide-react';
import { navItems } from '../constants.js';

const navIcons = {
    home: Home,
    explore: Compass,
    deals: Tag,
    experiences: Map,
    admin: LayoutDashboard,
};

export default function Header({
    onNav, currentPage, darkMode, setDarkMode, onOpenAuth, wishlistCount, cartCount,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const closeMobile = () => setMobileOpen(false);

    return (
        <header className="header">
            <div className="header-inner">
                <button className="logo" onClick={() => { onNav('home'); closeMobile(); }}>
                    <span className="logo-mark">◆</span>
                    <span className="logo-text">Danube<span>Stays</span></span>
                </button>

                <nav className={`nav ${mobileOpen ? 'open' : ''}`}>
                    {navItems.map((n) => {
                        const Icon = navIcons[n.id] || Home;
                        return (
                            <button
                                key={n.id}
                                className={`nav-link ${currentPage === n.id ? 'active' : ''}`}
                                onClick={() => { onNav(n.id); closeMobile(); }}
                            >
                                <Icon size={18} className="nav-link-icon" />
                                <span>{n.label}</span>
                            </button>
                        );
                    })}
                    <div className="nav-cta">
                        <button className="btn-ghost nav-cta-btn" onClick={() => { onOpenAuth(); closeMobile(); }}>
                            <LogIn size={16} /> Sign In
                        </button>
                        <button className="btn-primary nav-cta-btn" onClick={() => { onNav('explore'); closeMobile(); }}>
                            Book Now
                        </button>
                    </div>
                </nav>

                <div
                    className={`nav-backdrop ${mobileOpen ? 'open' : ''}`}
                    onClick={closeMobile}
                    aria-hidden={!mobileOpen}
                />

                <div className="header-actions">
                    <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
                        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button className="icon-btn badge" aria-label="Wishlist">
                        <Heart size={18} />
                        {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
                    </button>
                    <button className="icon-btn badge" aria-label="Notifications">
                        <Bell size={18} />
                        {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
                    </button>
                    <button className="btn-ghost" onClick={onOpenAuth}>
                        <LogIn size={16} /> Sign In
                    </button>
                    <button className="btn-primary small" onClick={() => onNav('explore')}>
                        Book Now
                    </button>
                    <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu" aria-expanded={mobileOpen}>
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
