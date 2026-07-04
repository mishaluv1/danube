import { Home, Compass, Tag, Map, LayoutDashboard, User } from 'lucide-react';
import { navItems } from '../constants.js';

const iconMap = {
    home: Home,
    explore: Compass,
    deals: Tag,
    experiences: Map,
    admin: LayoutDashboard,
};

export default function MobileNav({ onNav, currentPage, onOpenAuth }) {
    return (
        <nav className="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((n) => {
                const Icon = iconMap[n.id] || Home;
                return (
                    <button
                        key={n.id}
                        className={currentPage === n.id ? 'active' : ''}
                        onClick={() => onNav(n.id)}
                        aria-label={n.label}
                        aria-current={currentPage === n.id ? 'page' : undefined}
                    >
                        <Icon size={20} />
                        <span>{n.label}</span>
                    </button>
                );
            })}
            <button
                className="mobile-nav-auth"
                onClick={onOpenAuth}
                aria-label="Sign In"
            >
                <User size={20} />
                <span>Sign In</span>
            </button>
        </nav>
    );
}
